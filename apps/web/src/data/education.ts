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

export type EducationRole = {
  id: string;
  role: string;
  division: string;
  period: string;
  description: string;
  responsibilities: string[];
  impact?: string[];
  imageUrls: MasonryItem[];
};

export type EducationActivity = {
  id: string;
  title: string;
  category: string;
  period?: string;
  description: string;
  roles?: EducationRole[];
  responsibilities?: string[];
  impact?: string[];
  imageUrls?: MasonryItem[];
};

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
  activities: EducationActivity[];
  creations: {
    title: string;
    category: string;
    imageUrl: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    imageUrl: string;
  }[];
};

export const EDUCATION: Education[] = [
  {
    id: "binus",
    slug: "binus-university",
    institution: "BINUS University",
    major: "Computer Science",
    degree: "Undergraduate",
    period: "2022 — 2026",
    duration: "3.5 years",
    location: "Malang, Indonesia",

    introduction:
      "Four years of learning, experimenting, collaborating, and discovering different sides of technology beyond the classroom. My university journey was not only about academic learning, but also about exploring creative work, organizational experiences, and meaningful collaborations.",

    activities: [
      {
        id: "himti",
        title: "HIMTI BINUS University",
        category: "Organization",
        period: "March 2023 — March 2025",
        description:
          "My involvement in HIMTI allowed me to explore both creative production and organizational management. I started in the Creative and Design Division before taking on greater responsibilities in Public and Marketing.",

        roles: [
          {
            id: "vice-manager",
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
              },
              {
                id: "himti-manager-2",
                img: "https://picsum.photos/seed/himti-manager-2/900/600",
              },
            ],
          },

          {
            id: "activist",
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
              },
              {
                id: "himti-design-2",
                img: "https://picsum.photos/seed/himti-design-2/900/600",
              },
              {
                id: "himti-design-3",
                img: "https://picsum.photos/seed/himti-design-3/900/600",
              },
            ],
          },
        ],
      },

      {
        id: "disability-empowering",
        title: "Disability Empowering",
        category: "Volunteering",
        period: "",
        description:
          "Participated in a volunteer initiative supporting people with disabilities through product development assistance, collaboration, and inclusive activities.",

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
          },
          {
            id: "disability-volunteer-2",
            img: "https://picsum.photos/seed/disability-volunteer-2/900/600",
          },
          {
            id: "disability-volunteer-3",
            img: "https://picsum.photos/seed/disability-volunteer-3/900/600",
          },
        ],
      },
    ],

    creations: [
      {
        title: "Event Branding",
        category: "Graphic Design",
        imageUrl: "https://picsum.photos/seed/creative-01/900/1100",
      },
      {
        title: "Event Poster",
        category: "Poster Design",
        imageUrl: "https://picsum.photos/seed/creative-02/900/700",
      },
      {
        title: "Social Media Content",
        category: "Social Media",
        imageUrl: "https://picsum.photos/seed/creative-03/900/1000",
      },
      {
        title: "Event Certificate",
        category: "Graphic Design",
        imageUrl: "https://picsum.photos/seed/creative-04/900/800",
      },
    ],

    certifications: [
      {
        name: "Fundamentals of Deep Learning",
        issuer: "NVIDIA",
        imageUrl: "https://picsum.photos/seed/nvidia-cert/900/600",
      },
    ],
  },
];
