import { ExperienceSection } from "../experiences";
import { ServicesSection } from "./section/AboutExpertSection";
import { HeroSection } from "./section/HeroSection";

export const AboutPage = () => {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <ServicesSection />
    </>
  );
};
