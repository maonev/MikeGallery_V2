import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { EDUCATION } from "@/data/education";
import { Link } from "react-router";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export const EducationSection = () => {
  return (
    <Container>
      <Reveal>
        <header className="flex flex-col gap-2 border-b border-white/20 pb-8">
          <h1 className="text-4xl font-semibold md:text-6xl">Education</h1>

          <p className="text-sm font-medium text-white/70">
            A Brief Look Into My Academic Journey
          </p>
        </header>
      </Reveal>

      <div className="my-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {EDUCATION.map((education, index) => (
          <Reveal key={education.id} delay={index * 0.1}>
            <Link
              to={`/about/education/${education.slug}`}
              className="group flex h-full flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:border-[#ffde42]/50 hover:bg-white/[0.04] md:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#ffde42]">
                  {education.startYear} — {education.endYear ?? "Present"}
                </span>

                <FiArrowUpRight className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ffde42]" />
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-semibold transition-colors group-hover:text-[#ffde42] md:text-3xl">
                  {education.institution}
                </h2>

                <p className="text-sm text-white/60">
                  {education.degree} · {education.major}
                </p>

                <p className="flex items-center gap-2 text-xs text-white/40">
                  <FiMapPin />
                  {education.location}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-5">
                <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60">
                  {education.activities.length} Activities
                </span>

                <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60">
                  {education.achievements.length} Achievements
                </span>

                <span className="ml-auto self-center text-xs font-semibold text-[#ffde42]">
                  Explore Journey →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
};
