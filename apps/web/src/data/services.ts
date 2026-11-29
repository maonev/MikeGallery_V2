type Service = {
  id: string;
  title: string;
  description: string;
  deliverables: string;
};

export const SERVICES: Service[] = [
  {
    id: "branding",
    title: "Branding",
    description:
      "Cohesive visual identities—from logos to color systems and typography—packaged into practical guidelines built for real-world use.",
    deliverables: "Logo suite, typography & color tokens, brand book",
  },
  {
    id: "ux-design",
    title: "UX Design",
    description:
      "Auditing friction points in your product and restructuring user journeys so every interaction feels intuitive from day one.",
    deliverables: "UX audits, user journeys, interactive wireframes",
  },
  {
    id: "ui-design",
    title: "UI Design",
    description:
      "Crisp, high-contrast interfaces engineered around modular components that scale effortlessly across screens.",
    deliverables: "Component library, high-fidelity UI, clickable prototypes",
  },
  {
    id: "development",
    title: "Development",
    description:
      "Shipping production-ready web apps from pixel-accurate front ends to resilient back-end APIs and cloud deployment.",
    deliverables: "React & TypeScript apps, NestJS APIs, cloud CI/CD",
  },
];
