import type { Project } from "@/data/project";
import { Link } from "react-router";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export const OtherProjectsCard = ({
  project,
  className = "",
}: ProjectCardProps) => (
  <Link
    to={`/projects/${project.slug}`}
    className={`flex flex-col gap-4 ${className}`}>
    <img
      src={project.imageUrl}
      alt={project.title}
      loading="lazy"
      className="h-64 w-full rounded-2xl object-cover md:h-72 lg:hover:scale-110 transition duration-500"
    />
    <div className="flex flex-col gap-1 items-center text-center md:items-start md:text-start">
      <p className="text-sm font-semibold uppercase tracking-widest text-white">
        {project.title}
      </p>
      <h2 className="text-xs text-gray-500">{project.category}</h2>
    </div>
  </Link>
);
