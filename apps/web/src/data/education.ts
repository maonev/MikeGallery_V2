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

export type Education = {
  id: string;
  slug: string;
  institution: string;
  major: string;
  degree: string;
  period: string;
  duration?: string;
  location: string;
  introduction: string;
  logo: string;
  certifications: Certifications[];
};

export type Certifications = {
  id: string;
  name: string;
  issuer: string;
  imageUrl: string;
  linkUrl: string;
  year: number;
};

export const EDUCATION: Education[] = [
  {
    id: "binus",
    slug: "binus-university",
    institution: "BINUS University",
    major: "Computer Science",
    degree: "Bachelor Degree",
    period: "2022 — 2026",
    duration: "3.5 years",
    location: "Malang, Indonesia",
    introduction:
      "Four years of learning, experimenting, collaborating, and discovering different sides of technology beyond the classroom. My university journey was not only about academic learning, but also about exploring creative work, organizational experiences, and meaningful collaborations.",
    logo: "/img/logo/binus.png",
    certifications: [
      {
        id: "1",
        name: "Fundamental of Deep Learning",
        issuer: "NVIDIA",
        imageUrl: "https://picsum.photos/id/170/1600/900",
        linkUrl: "https://youtube.com",
        year: 2026,
      },
    ],
  },
];
