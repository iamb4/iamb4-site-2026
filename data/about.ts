import type { ContentBlock } from "@/types/content";

const paragraph = (text: string): ContentBlock => ({
  type: "paragraph",
  content: [{ type: "text", text }],
});

export const about: ContentBlock[] = [
  {
    type: "h3",
    content: [
      {
        type: "text",
        text: "Senior Frontend Engineer | Modern Product Engineering with Agentic Workflows",
      },
    ],
  },
  paragraph(
    "I'm a frontend-leaning software engineer in San Francisco, building full-stack products, prototypes, and scalable systems. I have more than ten years of experience working where design meets engineering, including helping build a design system from the ground up that served over 100 million people monthly. I've worked in-house and as a contractor for large companies, as well as on my own, building brands from zero to one.",
  ),
  paragraph(
    "Agentic engineering is now central to my day-to-day. It lets me move much faster, and shifts my focus from writing every line to making architectural and product decisions, while holding a high bar for quality.",
  ),
  paragraph(
    "Most recently, I've been building a greenfield Next.js and TypeScript platform for a healthcare billing company. Colleagues know me for simplifying complex problems and communicating clearly, and many I've worked with have become long-term collaborators. On the side, I'm always working on something new.",
  ),
];
