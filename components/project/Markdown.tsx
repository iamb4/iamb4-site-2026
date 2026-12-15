import ReactMarkdown, { type Components } from "react-markdown";

const components: Components = {
  p: ({ children }) => (
    <p className="text-card-description text-muted-foreground">{children}</p>
  ),
  // The body sits under the "Overview" h2, so ## renders as h3 and ### as h4.
  h2: ({ children }) => (
    <h3 className="mt-4 text-card-title text-foreground">{children}</h3>
  ),
  h3: ({ children }) => (
    <h4 className="mt-4 text-label text-foreground">{children}</h4>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-1 pl-5 text-card-description text-muted-foreground">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1 pl-5 text-card-description text-muted-foreground">
      {children}
    </ol>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-foreground underline underline-offset-2">
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
};

/** A project description, written in Markdown in the project's file. */
export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>;
}
