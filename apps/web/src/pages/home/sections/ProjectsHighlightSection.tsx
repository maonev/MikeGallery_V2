import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { Container } from "@/components/Container";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { PROJECTS } from "@/data/project";
import { Paths } from "@/routes/paths";
import { Link } from "react-router";

const FEATURED_LIMIT = 4;

export const ProjectsHighlightSection = () => {
  const featuredProjects = PROJECTS.filter((p) => p.isFeatured).slice(
    0,
    FEATURED_LIMIT,
  );
  if (featuredProjects.length === 0) return null;

  return (
    <Container>
      <div className="my-30 flex flex-col items-center justify-center gap-6">
        <h2 className="text-2xl md:text-5xl lg:text-5xl font-bold">
          My Projects Highlight
        </h2>
        <Link to={Paths.PROJECTS} className="w-fit">
          <InteractiveHoverButton className="uppercase bg-button-primary text-[10px] md:text-sm hover:border-button-primary font-rubik font-semibold text-black">
            explore more
          </InteractiveHoverButton>
        </Link>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {/* background color setting */}
          {/* only take mockup png */}
          {/* later setting bg gradient */}
          {featuredProjects.map((p) => (
            <StaggerItem key={p.id} className="flex flex-col gap-3">
              <Link to={`projects/${p.slug}`}>
                <img
                  src={p.imageUrl}
                  className="rounded-3xl object-cover object-top aspect-square xl:max-w-lg"
                />
              </Link>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-jkt font-medium">{p.title}</p>
                <p className="text-xs text-zinc-400 font-jkt">{p.category}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Container>
  );
};
