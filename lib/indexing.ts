// Whether search engines may index this deployment.
//
// Only a production deployment with ALLOW_INDEXING=true is indexable. Until the
// domain moves to Vercel, the site lives at iamb4.vercel.app next to the old
// site on iamb4.com, so production stays noindex too. Set ALLOW_INDEXING=true
// for Production in Vercel (and redeploy) when iamb4.com points here. Preview
// deployments and local builds are never indexable.
export function allowIndexing(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return env.VERCEL_ENV === "production" && env.ALLOW_INDEXING === "true";
}
