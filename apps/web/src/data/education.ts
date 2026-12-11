export type CampusActivity = {
  id: string;
  name: string;
  role: string;
  period: string;
  description: string;
  contributions: string[];
};

export type Education = {
  id: string;
  slug: string;
  institution: string;
  degree: string;
  major: string;
  startYear: number;
  endYear: number | null;
  location: string;
  desc: string;
  activities: CampusActivity[];
  achievements: string[];
  imageUrls: string[];
};

export const EDUCATION: Education[] = [
  {
    id: "education-1",
    slug: "university-name",
    institution: "Your University",
    degree: "Bachelor's Degree",
    major: "Informatics Engineering",
    startYear: 2022,
    endYear: null,
    location: "Indonesia",
    desc: "Write a brief introduction about your academic journey, interests, and what you have learned during your studies.",
    activities: [
      {
        id: "activity-1",
        name: "Student Organization",
        role: "Staff of Technology Division",
        period: "2023 - 2024",
        description: "Describe your experience in this organization.",
        contributions: [
          "Contributed to internal projects.",
          "Collaborated with other divisions.",
        ],
      },
    ],
    achievements: ["Academic Achievement", "Competition Achievement"],
    imageUrls: [],
  },
];
