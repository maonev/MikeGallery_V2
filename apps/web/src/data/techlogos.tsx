import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiPhp,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiLaravel,
  SiNestjs,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiMysql,
} from "react-icons/si";

type TechLogos = {
  node: React.ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
  hoverColor?: string;
};

const iconClass = "w-12 h-12 md:w-16 md:h-16";

export const techLogos: TechLogos[] = [
  {
    node: <SiTypescript className={iconClass} />,
    title: "TypeScript",
    hoverColor: "#3178C6",
  },
  {
    node: <SiPython className={iconClass} />,
    title: "Python",
    hoverColor: "#3776AB",
  },
  {
    node: <SiPhp className={iconClass} />,
    title: "PHP",
    hoverColor: "#777BB4",
  },
  {
    node: <SiJavascript className={iconClass} />,
    title: "JavaScript",
    hoverColor: "#F7DF1E",
  },

  // Frameworks & Tools
  {
    node: <SiReact className={iconClass} />,
    title: "React",
    hoverColor: "#61DAFB",
  },
  {
    node: <SiTailwindcss className={iconClass} />,
    title: "Tailwind CSS",
    hoverColor: "#38BDF8",
  },
  {
    node: <SiLaravel className={iconClass} />,
    title: "Laravel",
    hoverColor: "#FF2D20",
  },
  {
    node: <SiGit className={iconClass} />,
    title: "Git",
    hoverColor: "#F05032",
  },
  {
    node: <SiGithub className={iconClass} />,
    title: "GitHub",
    hoverColor: "#E4E4E7", // Terang agar kontras di tema gelap/hitam
  },

  // Backend, ORMs & Databases
  {
    node: <SiNestjs className={iconClass} />,
    title: "NestJS",
    hoverColor: "#E0234E",
  },
  {
    node: <SiExpress className={iconClass} />,
    title: "Express.js",
    hoverColor: "#A1A1AA", // Netral terang agar terlihat jelas di background hitam
  },
  {
    node: <SiPrisma className={iconClass} />,
    title: "Prisma",
    hoverColor: "#5A67D8",
  },
  {
    node: <SiPostgresql className={iconClass} />,
    title: "PostgreSQL",
    hoverColor: "#4169E1",
  },
  {
    node: <SiMysql className={iconClass} />,
    title: "MySQL",
    hoverColor: "#4479A1",
  },
];
