// Captures pages for a pull request and publishes them to the `pr-screenshots`
// branch, so the PR can show them inline. Run with
// `pnpm screenshots <pr> <label> <base-url> <path…> [--full]`.
//
//   pnpm screenshots 67 before https://iamb4.vercel.app / /work/talentsky
//   pnpm screenshots 67 after http://localhost:3300 / /work/talentsky
//
// Each path is captured at phone (390px) and desktop (1440px) widths: the first
// screen by default, the whole page with --full. Images go to pr-<n>/ on the
// `pr-screenshots` branch (images only, never merged), committed and pushed
// through a temporary git worktree, so the current checkout is untouched.
// Prints Markdown with the image links, ready for the PR body or a comment.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const BRANCH = "pr-screenshots";
const REPO = "iamb4/iamb4-site-2026";
const WIDTHS = [
  { name: "phone", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const full = args.includes("--full");
const [pr, label, base, ...paths] = args.filter((a) => a !== "--full");

if (!/^\d+$/.test(pr ?? "") || !/^[a-z0-9-]+$/.test(label ?? "") || !base) {
  console.error(
    "Usage: pnpm screenshots <pr> <label> <base-url> <path…> [--full]",
  );
  process.exit(1);
}
if (paths.length === 0) paths.push("/");

const git = (cwd, ...a) =>
  execFileSync("git", a, { cwd, encoding: "utf8" }).trim();
const slug = (path) =>
  path === "/"
    ? "home"
    : path.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-");

// Check out the screenshots branch in a temporary worktree.
const work = mkdtempSync(join(tmpdir(), "pr-screenshots-"));
const remoteHasBranch =
  git(root, "ls-remote", "--heads", "origin", BRANCH) !== "";
if (remoteHasBranch) {
  git(root, "fetch", "-q", "origin", BRANCH);
  git(root, "worktree", "add", "-q", "--detach", work, `origin/${BRANCH}`);
} else {
  git(root, "worktree", "add", "-q", "--detach", work);
  git(work, "switch", "-q", "--orphan", BRANCH);
}

try {
  const dir = join(work, `pr-${pr}`);
  mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch();
  const shots = [];
  for (const path of paths) {
    for (const size of WIDTHS) {
      const page = await browser.newPage({
        viewport: { width: size.width, height: size.height },
      });
      await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });
      if (full) {
        // Scroll through so lazy images load before the full-page capture.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 80));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(500);
      }
      const file = `${slug(path)}-${size.name}-${label}.png`;
      await page.screenshot({ path: join(dir, file), fullPage: full });
      shots.push({ path, size, file });
      await page.close();
    }
  }
  await browser.close();

  git(work, "add", `pr-${pr}`);
  const staged = git(work, "diff", "--cached", "--name-only");
  if (staged) {
    git(work, "commit", "-q", "-m", `Screenshots for PR #${pr} (${label}).`);
    git(work, "push", "-q", "origin", `HEAD:refs/heads/${BRANCH}`);
  }

  const url = (file) =>
    `https://raw.githubusercontent.com/${REPO}/${BRANCH}/pr-${pr}/${file}`;
  const img = (file, size) =>
    `<img src="${url(file)}" width="${size.name === "phone" ? 240 : 480}">`;
  const lines = [];
  for (const path of paths) {
    const mine = shots.filter((s) => s.path === path);
    // After an earlier "before" run for the same page, print a comparison.
    const before = (s) => `${slug(path)}-${s.size.name}-before.png`;
    const compare =
      label !== "before" && mine.every((s) => existsSync(join(dir, before(s))));
    if (compare) {
      lines.push(
        `**\`${path}\`**`,
        "",
        `| | Before | ${label[0].toUpperCase()}${label.slice(1)} |`,
        "| --- | --- | --- |",
        ...mine.map(
          (s) =>
            `| ${s.size.name === "phone" ? "Phone" : "Desktop"} (${s.size.width}px) | ${img(before(s), s.size)} | ${img(s.file, s.size)} |`,
        ),
        "",
      );
    } else {
      lines.push(
        `**${label}: \`${path}\`**`,
        "",
        "| Phone (390px) | Desktop (1440px) |",
        "| --- | --- |",
        `| ${mine.map((s) => img(s.file, s.size)).join(" | ")} |`,
        "",
      );
    }
  }
  console.log(lines.join("\n"));
} finally {
  git(root, "worktree", "remove", "--force", work);
  if (existsSync(work)) rmSync(work, { recursive: true, force: true });
  // The first run creates the branch locally; it only needs to exist on GitHub.
  if (!remoteHasBranch) git(root, "branch", "-D", "-q", BRANCH);
}
