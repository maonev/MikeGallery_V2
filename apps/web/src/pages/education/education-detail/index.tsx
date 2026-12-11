import { Container } from "@/components/Container";
import { EDUCATION } from "@/data/education";
import { Link, useParams } from "react-router";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { Reveal } from "@/components/animations/Reveal";
import { NotFoundPage } from "@/pages/NotFoundPage";

export const EducationDetailPage = () => {
  const { slug } = useParams();

  const education = EDUCATION.find((item) => item.slug === slug);

  if (!education) return <NotFoundPage />;

  return (
    <Container>
      {/* Back */}
      <Reveal>
        <Link
          to="/about"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#ffde42]">
          <FiArrowLeft />
          Back to About
        </Link>
      </Reveal>

      {/* Hero */}
      <Reveal>
        <header className="flex flex-col gap-5 border-b border-white/20 pb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ffde42]">
            Academic Journey
          </span>

          <h1 className="text-3xl font-semibold md:text-5xl lg:text-6xl">
            {education.institution}
          </h1>

          <div className="flex flex-col gap-2 text-sm text-white/60 md:flex-row md:items-center md:gap-6">
            <span>
              {education.degree} · {education.major}
            </span>

            <span>
              {education.startYear} — {education.endYear ?? "Present"}
            </span>

            <span>{education.location}</span>
          </div>
        </header>
      </Reveal>

      {/* Overview */}
      <section className="my-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">
            Academic Overview
          </h2>
          <p className="mt-2 text-xs text-white/40">A little introduction</p>
        </div>

        <div className="md:col-span-2">
          <p className="text-sm leading-8 text-white/70 md:text-base">
            {education.desc}
          </p>
        </div>
      </section>

      <hr className="border-white/15" />

      {/* Activities */}
      <section className="my-16">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold md:text-5xl">
            Campus Involvement
          </h2>

          <p className="mt-2 text-sm text-white/50">
            Organizations, communities, and activities.
          </p>
        </div>

        <div className="flex flex-col">
          {education.activities.map((activity, index) => (
            <Reveal key={activity.id} delay={index * 0.1}>
              <article className="grid grid-cols-1 gap-5 border-t border-white/15 py-8 md:grid-cols-3 md:gap-10">
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-[#ffde42]">
                    {activity.period}
                  </span>

                  <h3 className="text-xl font-semibold">{activity.name}</h3>

                  <p className="text-xs text-white/50">{activity.role}</p>
                </div>

                <div className="flex flex-col gap-4 md:col-span-2">
                  <p className="text-sm leading-7 text-white/60">
                    {activity.description}
                  </p>

                  <ul className="flex flex-col gap-2">
                    {activity.contributions.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-white/70">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ffde42]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <hr className="border-white/15" />

      {/* Achievements */}
      <section className="my-16">
        <h2 className="mb-8 text-3xl font-semibold md:text-5xl">
          Achievements
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {education.achievements.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-xl border border-white/10 p-5 transition hover:border-[#ffde42]/40">
              <span className="text-sm text-white/80">{item}</span>

              <FiArrowUpRight className="text-[#ffde42]" />
            </div>
          ))}
        </div>
      </section>

      {/* Documentation */}
      {education.imageUrls.length > 0 && (
        <section className="my-16">
          <h2 className="mb-8 text-3xl font-semibold md:text-5xl">
            Documentation
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {education.imageUrls.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Academic documentation ${index + 1}`}
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
};
