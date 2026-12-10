import { Container } from "@/components/Container";
import ReflectiveCard from "@/components/ui/ReflectiveCard";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Paths } from "@/routes/paths";
import { Link } from "react-router";

export const HeroSection = () => {
  return (
    <Container className="flex flex-col gap-20 md:flex-row md:items-center">
      <div className="flex flex-col gap-3 md:gap-5 xl:pr-50">
        <h1 className="text-4xl font-bold tracking-tight leading-tight text-balance lg:text-6xl">
          A bit more about{" "}
          <span className="text-button-primary">what I do</span>
        </h1>
        <p className="text-[#979797] text-sm lg:text-lg">
          Mike is a software engineer focusing on modern development. His
          portfolio showcases a range of full-stack builds, combining intuitive
          interfaces with reliable backend systems.
        </p>
        <Link to={Paths.ABOUT} className="py-8 w-fit">
          <ShinyButton className="bg-button-primary font-semibold text-black text-xs font-rubik">
            More About Me
          </ShinyButton>
        </Link>
      </div>
      <div className="relative w-full max-w-sm">
        <ReflectiveCard
          name="Michael Valentino W"
          role="Fullstack Developer"
          idLabel="EMAIL"
          idValue="mikegalleryy@gmail.com"
          webcam={false}
          tint="#f3cf8a"
          metalness={1}
          roughness={0.85}
          blurStrength={6}
          shine={2}
          glare={0.5}
          grayscale={1}
          warp={0.6}
          warpScale={1}
          bevel={12}
          tiltStrength={12}
          radius={24}
          enableTilt
          intro>
          <img
            src="/img/michaels.jpg"
            alt="Michael"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-top opacity-80 mix-blend-overlay"
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        </ReflectiveCard>
      </div>
    </Container>
  );
};
