import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla id sollicitudin nisl. Nullam quam ante, rhoncus eget malesuada in, facilisis eget urna. Duis vel sollicitudin urna. In non neque in sem maximus scelerisque. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla id sollicitudin nisl.",
      },
    ],
  },
];

export type WorkItemCategory =
  | "design"
  | "development"
  | "identity"
  | "apparel";

export const ALL_WORK_CATEGORIES: WorkItemCategory[] = [
  "design",
  "development",
  "identity",
  "apparel",
];

export type WorkItem = {
  workInfo: {
    tagline: string;
    title: string;
    description: string;
  };
  categories: WorkItemCategory[];
  years: number[];
  image: string;
  link: string;
};

export const work: WorkItem[] = [
  {
    workInfo: {
      tagline: "Creative Director, Designer, Developer",
      title: "Awesome Surfboards",
      description:
        "Awesome Surfboards is a brand started in 2013 as a creative outlet, producing surfboards, hard goods, and later a small clothing line.",
    },
    categories: ["design", "development"],
    years: [2025],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/awesome-surfboards/",
  },
  {
    workInfo: {
      tagline: "Front-end Developer",
      title: "Onset Ventures",
      description: "Front-end development work for the Onset Ventures website.",
    },
    categories: ["development"],
    years: [2024],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/onset-ventures/",
  },
  {
    workInfo: {
      tagline: "Front-end Developer",
      title: "Homeschool Outerwear",
      description:
        "Front-end development of a fully responsive WordPress-based site for a high-end outerwear company.",
    },
    categories: ["development"],
    years: [2023],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/homeschool-outerwear/",
  },
  {
    workInfo: {
      tagline: "Front-end Developer",
      title: "Moniker",
      description:
        "Responsive WordPress site featuring custom grid layouts and subtle animations for a branding studio.",
    },
    categories: ["development"],
    years: [2022],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/moniker/",
  },
  {
    workInfo: {
      tagline: "Designer",
      title: "Arno Surfboards",
      description:
        "Logo design for a San Francisco surfboard brand, including retro and dynamic logo directions.",
    },
    categories: ["design"],
    years: [2021],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/arno-surfboards/",
  },
  {
    workInfo: {
      tagline: "Creative Director, Designer, Developer",
      title: "Public Barber Salon",
      description:
        "Brand identity, print collateral, and website design for a San Francisco barbershop.",
    },
    categories: ["design", "development"],
    years: [2020],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/public-barber-salon-2/",
  },
  {
    workInfo: {
      tagline: "Creative Director, Designer, Developer",
      title: "PMuck Artist/Studio",
      description:
        "Website and identity design for a German music producer and sound engineer.",
    },
    categories: ["design", "development"],
    years: [2019],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/pmuck-artiststudio/",
  },
  {
    workInfo: {
      tagline: "Creative Director, Designer, Developer",
      title: "Tonal Clothing",
      description:
        "Independent clothing brand project involving product development, marketing, and ecommerce.",
    },
    categories: ["design", "development"],
    years: [2018],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/tonal-clothing/",
  },
  {
    workInfo: {
      tagline: "Creative Director, Designer, Developer",
      title: "Mansfield-Dunne Wines",
      description:
        "Website redesign to position the winery as a boutique premium Pinot Noir producer.",
    },
    categories: ["design", "development"],
    years: [2017],
    image: "/placeholder.jpg",
    link: "http://iamb4.com/projects/mansfield-dunne-wines/",
  },
];
