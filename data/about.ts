import type { ContentBlock } from "@/types/content";

const paragraph = (text: string): ContentBlock => ({
  type: "paragraph",
  content: [{ type: "text", text }],
});

export const about: ContentBlock[] = [
  paragraph(
    "I'm a front end leaning software engineer in San Francisco, building full-stack products, prototypes, and scalable systems. I have more than ten years of experience working where design meets engineering, including helping build a design system from the ground up that served over 100 million people. I've worked in-house and as a contractor for large companies, as well as on my own, building brands from zero to one.",
  ),
  paragraph(
    "Agentic coding is now central to how I work. I scope tasks for AI agents, give them clear context and constraints, and review their output closely, which lets me spend more of my time on architecture and product decisions.",
  ),
  paragraph(
    "Most recently, I've been building a greenfield Next.js and TypeScript platform for a healthcare billing company. Colleagues know me for simplifying complex problems and communicating clearly. On the side, I'm building a few products of my own.",
  ),
];
