import { ReactNode } from "react";

type HeadlineAndCopyType = {
  title: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  text?: string;
  children?: ReactNode;
};

export function HeadlineAndCopy({
  title,
  as = "h2",
  text,
  children,
}: HeadlineAndCopyType) {
  const Tag = as;

  return (
    <div className="mb-20">
      <Tag className="mb-8 text-6xl font-bold tracking-tight text-foreground">
        {title}
      </Tag>
      {text && (
        <p className="text-2xl leading-relaxed text-muted-foreground">
          {text}
        </p>
      )}
      {children}
    </div>
  );
}
