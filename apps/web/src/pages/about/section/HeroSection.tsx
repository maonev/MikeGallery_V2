import { Container } from "@/components/Container";
import LogoLoop from "@/components/ui/LogoLoop";
import { techLogos } from "@/data/techlogos";
import { motion } from "motion/react";

export const HeroSection = () => {
  return (
    <Container className="text-white">
      <div className="border-b pb-6 md:pb-10 flex flex-col gap-1 md:gap-2">
        <h1 className="text-4xl md:text-6xl font-bold">About Me</h1>
        <p className="text-gray-500 text-xs md:text-sm">
          Little Brief About Myself
        </p>
      </div>
      <div className="my-10 md:mb-20 grid w-full grid-cols-1 md:grid-cols-2 items-center gap-3 md:px-6">
        <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold">
          My mission is to make design easier.
        </h2>
        <p className="text-gray-500 text-sm lg:text-lg font-semibold">
          Create custom Designs with AARONN that converts more visitors than any
          website. With lots of unique design, you can easily select a logo
          without hassle. Create custom landing logos with AARONN that converts
          more visitors than any website. With lots of revisions, you can easily
          build a logo without problem.
        </p>
      </div>
      <div className="relative w-full flex flex-col gap-4 md:flex-row">
        <div className="w-full md:w-[35%]">
          <img
            src="/img/someone.jpg"
            alt=""
            className="w-full h-full rounded-xl aspect-3/4 object-cover object-top"
          />
        </div>

        <div className="hidden md:block md:w-[65%]">
          <img
            src="/img/whoknows.jpg"
            alt=""
            className="w-full h-full rounded-xl aspect-4/3 md:aspect-auto object-cover object-top"
          />
        </div>

        <motion.span
          aria-hidden
          className="absolute -top-3 right-2 md:top-auto md:-bottom-3 md:-right-4 h-6 w-20 rounded-full border-3 border-button-primary"
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          aria-hidden
          className="absolute -left-3 bottom-10 md:bottom-auto md:-top-5 md:-left-3 h-24 w-8 rounded-full border-3 border-button-primary"
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
      <div className="my-20 md:my-30">
        <LogoLoop
          logos={techLogos}
          direction="right"
          fadeOutWidth={0.17}
          speed={70}
          fadeOut={true}
          gap={44}
          layout="line"
          bend={0.5}
          magnify={0.8}
          labels="hover"
          muted={0.5}
          className="cursor-pointer"
        />
      </div>
    </Container>
  );
};
