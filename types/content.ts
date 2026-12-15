export type HTag = {
  type: "text";
  text: string;
};

export type TextContent = {
  type: "text";
  text: string;
};

export type ListItemContent = {
  type: "li";
  text: string;
};

export type ContentBlock = {
  /** Headings start at h3: the page has the h1 and each section title is an h2. */
  type: "paragraph" | "ul" | "h3" | "h4" | "h5" | "h6";
  content: (HTag | TextContent | ListItemContent)[];
};
