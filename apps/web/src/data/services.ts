type Service = {
  id: string;
  title: string;
  description: string;
  deliverables: string;
};

export const SERVICES: Service[] = [
  {
    id: "frontend-engineering",
    title: "Frontend Engineering",
    description:
      "Building responsive, interactive user interfaces with clean component architecture, turning designs into fast, accessible experiences across devices.",
    deliverables:
      "Single-page apps, reusable UI systems, smooth micro-interactions",
  },
  {
    id: "backend-apis",
    title: "Backend & API Architecture",
    description:
      "Designing secure, modular server-side systems and well documented APIs built to handle complex business logic and scale reliably.",
    deliverables: "RESTful APIs, auth, and role systems",
  },
  {
    id: "database-optimization",
    title: "Database & System Design",
    description:
      "Structuring relational schemas, optimizing slow queries, and ensuring data integrity from initial ERD planning to production workloads.",
    deliverables: "ERD architecture, SQL query tuning, indexing & transactions",
  },
  {
    id: "fullstack-deployment",
    title: "E2E Product Delivery",
    description:
      "Taking ideas from zero to live production, connecting decoupled front ends and back ends with cloud/serverless databases, storage, and automated workflows.",
    deliverables:
      "Full-stack web apps, cloud & storage setup, production deployment",
  },
];
