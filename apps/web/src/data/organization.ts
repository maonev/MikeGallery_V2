export interface MasonryItem {
  id: string | number;
  img: string;
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  alt?: string;
  span?: number;
}

export type OrganizationRole = {
  id: string;
  slug: string;
  role: string;
  division: string;
  period: string;
  description: string;
  responsibilities: string[];
  impact?: string[];
  imageUrls: MasonryItem[];
  videoLink?: string;
};

export type Organization = {
  id: string;
  educationId: string;
  slug: string;
  name: string;
  period: string;
  description: string;
  logo: string;
  roles: OrganizationRole[];
};

export const ORGANIZATIONS: Organization[] = [
  {
    id: "himti",
    educationId: "binus",
    slug: "himti",
    name: "HIMTI BINUS University",
    period: "March 2023 — March 2025",
    description:
      "My involvement in HIMTI allowed me to explore both creative production and organizational management. I started in the Creative and Design Division before taking on greater responsibilities in Public and Marketing.",
    logo: "/img/logo/himti.png",
    roles: [
      {
        id: "vice-manager",
        slug: "vice-manager-public-and-marketing",
        role: "Vice Manager",
        division: "Public and Marketing Division",
        period: "October 2023 — March 2025",
        description:
          "Responsible for supporting the organization's communication, social media presence, and event management.",
        responsibilities: [
          "Managed and uploaded relevant Instagram content.",
          "Managed internal and external organizational events.",
          "Helped promote upcoming events.",
        ],
        impact: [
          "Supported 4+ events with 80+ participants each.",
          "Contributed to a 10% increase in Instagram engagement rate.",
        ],
        imageUrls: [
          {
            id: "himti-manager-1",
            img: "https://picsum.photos/seed/himti-manager-1/900/600",
            alt: "HIMTI Vice Manager event documentation 1",
          },
          {
            id: "himti-manager-2",
            img: "https://picsum.photos/seed/himti-manager-2/900/600",
            alt: "HIMTI Vice Manager event documentation 2",
          },
        ],
        videoLink:
          "https://www.youtube-nocookie.com/embed/6siHxgULZdc?si=v9HEm7LxLs41gmbt",
      },
      {
        id: "activist",
        slug: "activist-creative-and-design",
        role: "Activist",
        division: "Creative and Design Division",
        period: "March 2023 — October 2023",
        description:
          "Worked on creative materials and visual documentation to support organizational events.",
        responsibilities: [
          "Created event logos, posters, certificates, and other designs.",
          "Edited videos from documented events.",
        ],
        impact: [
          "Designed event materials for activities with 50+ participants.",
          "94% of participants and committee members liked the designs.",
        ],
        imageUrls: [
          {
            id: "himti-design-1",
            img: "https://picsum.photos/seed/himti-design-1/900/600",
            alt: "HIMTI Creative and Design work 1",
          },
          {
            id: "himti-design-2",
            img: "https://picsum.photos/seed/himti-design-2/900/600",
            alt: "HIMTI Creative and Design work 2",
          },
          {
            id: "himti-design-3",
            img: "https://picsum.photos/seed/himti-design-3/900/600",
            alt: "HIMTI Creative and Design work 3",
          },
        ],
        videoLink:
          "https://www.youtube-nocookie.com/embed/6siHxgULZdc?si=v9HEm7LxLs41gmbt",
      },
    ],
  },
];
