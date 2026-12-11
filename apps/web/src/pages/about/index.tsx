import { Reveal } from "@/components/animations/Reveal";
import { ExperienceSection } from "../experiences";
import { ServicesSection } from "./section/AboutExpertSection";
import { HeroSection } from "./section/HeroSection";
import { EducationSection } from "../education";

export const AboutPage = () => {
  return (
    <>
      <Reveal>
        <HeroSection />
      </Reveal>
      <Reveal>
        <ExperienceSection />
      </Reveal>
      <Reveal>
        <EducationSection />
      </Reveal>
      <Reveal>
        <ServicesSection />
      </Reveal>
    </>
  );
};
