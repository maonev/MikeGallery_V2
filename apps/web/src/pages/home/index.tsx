import { Reveal } from "@/components/animations/Reveal";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsHighlightSection } from "./sections/ProjectsHighlightSection";

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <Reveal>
        <ProjectsHighlightSection />
      </Reveal>
    </>
  );
};
