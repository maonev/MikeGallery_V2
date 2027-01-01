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

export type Volunteer = {
  id: string;
  educationId: string;
  slug: string;
  name: string;
  period?: string;
  description: string;
  logo: string;
  responsibilities: string[];
  impact?: string[];
  imageUrls: MasonryItem[];
  videoLink?: string;
};

export const VOLUNTEERS: Volunteer[] = [
  {
    id: "disability-empowering",
    educationId: "binus",
    slug: "tfi",
    name: "Disability Empowering",
    period: "", // opsional, bisa dihapus atau diisi nanti
    description:
      "Participated in a volunteer initiative supporting people with disabilities through product development assistance, collaboration, and inclusive activities.",
    logo: "/img/logo/tfi.png",
    responsibilities: [
      "Helped UMKMs with disabilities expand their products.",
      "Edited testimonial videos from product-making videos.",
      "Connected different groups and coordinated group members.",
    ],
    impact: [
      "Led a volunteer initiative supporting students with disabilities and promoting accessibility and engagement in inclusive education settings.",
    ],
    imageUrls: [
      {
        id: "disability-volunteer-1",
        img: "https://picsum.photos/seed/disability-volunteer-1/900/600",
        alt: "Disability Empowering volunteer activity 1",
      },
      {
        id: "disability-volunteer-2",
        img: "https://picsum.photos/seed/disability-volunteer-2/900/600",
        alt: "Disability Empowering volunteer activity 2",
      },
      {
        id: "disability-volunteer-3",
        img: "https://picsum.photos/seed/disability-volunteer-3/900/600",
        alt: "Disability Empowering volunteer activity 3",
      },
    ],
    videoLink: "https://www.youtube-nocookie.com/embed/6siHxgULZdc?si=v9HEm7LxLs41gmbt",
  },
];
