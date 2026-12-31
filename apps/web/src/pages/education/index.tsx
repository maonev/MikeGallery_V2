import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { EDUCATION } from "@/data/education";
import { Link } from "react-router";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export const EducationSection = () => {
  return (
    <Container className="text-white">
      <Reveal>
        <header className="flex flex-col gap-3 border-b border-white/20 pb-8">
          <h1 className="text-4xl font-semibold md:text-6xl">Education</h1>

          <p className="text-sm font-medium text-white/60">
            A Look Into My Academic Journey
          </p>
        </header>
      </Reveal>

      <div className="my-12 flex flex-col gap-16">
        {EDUCATION.map((education, index) => (
          <Reveal key={education.id}>
            <Link
              to={`/about/education/${education.slug}`}
              className="group grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center lg:gap-16"
            >
              {/* Campus Image */}
              <div
                className={`relative overflow-hidden rounded-2xl ${index % 2 !== 0 ? "md:order-2" : ""}`}
              >
                <img
                  src={`https://picsum.photos/seed/campus-${education.id}/1200/800`}
                  alt={education.institution}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                <span className="absolute bottom-5 left-5 text-xs font-medium tracking-widest text-white/80">
                  {education.location.toUpperCase()}
                </span>
              </div>

              {/* Information */}
              <div
                className={`flex flex-col gap-5 ${index % 2 !== 0 ? "md:order-1" : ""}`}
              >
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-button-primary">
                  <span>0{index + 1}</span>
                  <span className="h-px w-10 bg-button-primary/50" />
                  Academic Journey
                </div>

                <h2 className="text-3xl font-semibold transition-colors group-hover:text-button-primary md:text-4xl lg:text-5xl">
                  {education.institution}
                </h2>

                <div className="flex flex-col gap-2 text-sm text-white/60">
                  <span>
                    {education.degree} · {education.major}
                  </span>

                  <span>{education.period}</span>

                  <span className="flex items-center gap-2">
                    <FiMapPin />
                    {education.location}
                  </span>
                </div>

                <p className="max-w-xl text-sm leading-7 text-white/50">
                  {education.introduction}
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-button-primary">
                  Explore Journey
                  <FiArrowUpRight className="text-base transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
};
