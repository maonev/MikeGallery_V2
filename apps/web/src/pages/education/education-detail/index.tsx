import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { EDUCATION } from "@/data/education";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { Link, useParams } from "react-router";
import { FiArrowUpRight, FiCalendar, FiMapPin } from "react-icons/fi";
import Masonry from "@/components/ui/Masonry";

export const EducationDetailPage = () => {
  const { slug } = useParams();

  const education = EDUCATION.find((item) => item.slug === slug);

  if (!education) return <NotFoundPage />;

  const creativeImages = education.creations.map((item, index) => ({
    id: `creation-${index}`,
    img: item.imageUrl,
    title: item.title,
    alt: item.title,
  }));

  return (
    <Container className="text-white">
      {/* ================================= */}
      {/* CHAPTER 01 — THE BEGINNING */}
      {/* ================================= */}

      <Reveal>
        <section className="grid grid-cols-1 gap-8 border-b border-white/20 pb-12 md:grid-cols-2 md:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffde42]">
              Chapter 01 / The Beginning
            </span>

            <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              Where It
              <br />
              All Started.
            </h1>

            <h2 className="text-xl font-medium text-white/80">
              {education.institution}
            </h2>

            <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/50">
              <span className="flex items-center gap-2">
                <FiCalendar />
                {education.period}
              </span>

              {education.duration && (
                <span className="italic">({education.duration})</span>
              )}

              <span className="flex items-center gap-2">
                <FiMapPin />
                {education.location}
              </span>
            </div>

            <p className="text-sm leading-8 text-white/60 md:text-base">
              {education.introduction}
            </p>

            <div className="border-l-2 border-[#ffde42] py-1 pl-4">
              <p className="text-sm font-medium">{education.degree}</p>

              <p className="mt-1 text-xs text-white/50">{education.major}</p>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://picsum.photos/seed/campus-hero/1200/1400"
              alt={education.institution}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />

            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <span className="absolute bottom-5 left-5 text-xs font-medium tracking-widest text-white/80">
              MALANG, INDONESIA
            </span>
          </div>
        </section>
      </Reveal>

      {/* ================================= */}
      {/* CHAPTER 02 — BEYOND THE CLASSROOM */}
      {/* ================================= */}

      <section className="my-20">
        <Reveal>
          <header className="mb-12 flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffde42]">
              CHAPTER 02
            </span>

            <h2 className="text-3xl font-semibold md:text-5xl lg:text-6xl">
              Beyond the Classroom.
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-white/50">
              Experiences beyond academics, from organizational responsibilities
              to meaningful community involvement.
            </p>
          </header>
        </Reveal>

        <div className="flex flex-col gap-16">
          {education.activities.map((activity, index) => (
            <Reveal key={activity.id}>
              <article className="grid grid-cols-1 gap-8 border-t border-white/15 pt-8 lg:grid-cols-3 lg:gap-12">
                {/* Activity Heading */}

                <div className="flex flex-col gap-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#ffde42]">
                    0{index + 1} / Experience
                  </span>

                  <h3 className="text-2xl font-semibold md:text-3xl">
                    {activity.title}
                  </h3>

                  <span className="text-sm font-medium text-white/80">
                    {activity.category}
                  </span>

                  {activity.period && (
                    <span className="text-xs text-white/40">
                      {activity.period}
                    </span>
                  )}
                </div>

                {/* Activity Details */}

                <div className="flex flex-col gap-7 lg:col-span-2">
                  <p className="text-sm leading-8 text-white/60">
                    {activity.description}
                  </p>

                  {activity.roles?.length ? (
                    /* ORGANIZATION: HIMTI */

                    <div className="flex flex-col gap-12">
                      {activity.roles.map((role) => (
                        <div key={role.id} className="flex flex-col gap-5">
                          {/* Role Information */}

                          <div className="border-l-2 border-[#ffde42] py-1 pl-4">
                            <h4 className="font-semibold">{role.role}</h4>

                            <p className="text-xs text-white/50">
                              {role.division}
                            </p>

                            <p className="mt-1 text-xs text-white/40">
                              {role.period}
                            </p>
                          </div>

                          <p className="text-sm leading-7 text-white/60">
                            {role.description}
                          </p>

                          {/* Responsibilities */}

                          <div className="flex flex-col gap-3">
                            <h5 className="text-xs font-semibold uppercase tracking-widest text-white/80">
                              Responsibilities
                            </h5>

                            <ul className="flex flex-col gap-3">
                              {role.responsibilities.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-sm leading-7 text-white/60"
                                >
                                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ffde42]" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Impact */}

                          {role.impact?.length ? (
                            <div className="flex flex-col gap-3 rounded-xl bg-white/[0.035] p-5">
                              <h5 className="text-xs font-semibold uppercase tracking-widest text-[#ffde42]">
                                Contributions & Impact
                              </h5>

                              {role.impact.map((item, i) => (
                                <p
                                  key={i}
                                  className="text-sm leading-7 text-white/60"
                                >
                                  {item}
                                </p>
                              ))}
                            </div>
                          ) : null}

                          {/* Role Documentation */}

                          {role.imageUrls.length > 0 && (
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {role.imageUrls.map((image) => (
                                <img
                                  key={image.id}
                                  src={image.img}
                                  alt={
                                    image.alt ?? `${role.role} documentation`
                                  }
                                  loading="lazy"
                                  className="aspect-video w-full rounded-xl object-cover"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* VOLUNTEERING: DISABILITY EMPOWERING */

                    <>
                      {/* Responsibilities */}

                      {activity.responsibilities?.length ? (
                        <div className="flex flex-col gap-3">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/80">
                            Responsibilities
                          </h4>

                          <ul className="flex flex-col gap-3">
                            {activity.responsibilities.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-sm leading-7 text-white/60"
                              >
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ffde42]" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {/* Impact */}

                      {activity.impact?.length ? (
                        <div className="flex flex-col gap-3 rounded-xl bg-white/[0.035] p-5">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#ffde42]">
                            Contributions & Impact
                          </h4>

                          {activity.impact.map((item, i) => (
                            <p
                              key={i}
                              className="text-sm leading-7 text-white/60"
                            >
                              {item}
                            </p>
                          ))}
                        </div>
                      ) : null}

                      {/* Activity Documentation */}

                      {activity.imageUrls?.length ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {activity.imageUrls.map((image) => (
                            <img
                              key={image.id}
                              src={image.img}
                              alt={
                                image.alt ?? `${activity.title} documentation`
                              }
                              loading="lazy"
                              className="aspect-video w-full rounded-xl object-cover"
                            />
                          ))}
                        </div>
                      ) : null}
                    </>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================= */}
      {/* CHAPTER 03 — CREATIVE WORK */}
      {/* ================================= */}

      <section className="my-20">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffde42]">
              Chapter 03 / Creative Work
            </span>

            <h2 className="text-3xl font-semibold md:text-5xl lg:text-6xl">
              Things I've
              <br />
              Created.
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-white/50">
              A collection of creative works, visual experiments, and designs
              created throughout my university journey.
            </p>
          </div>
        </Reveal>

        {creativeImages.length > 0 && (
          <Masonry
            items={creativeImages}
            columnWidth={280}
            gap={12}
            radius={12}
            animateFrom="bottom"
            hoverEffect="lift"
            captions="none"
            lightbox
            draggable={false}
            columns={2}
            stagger={0.06}
            duration={0.6}
            blurToFocus
            focusOnHover
            parallax={0}
            revealOnScroll
          />
        )}

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {education.creations.map((creation, index) => (
            <div key={index} className="flex flex-col gap-2">
              <span className="text-sm font-medium">{creation.title}</span>

              <span className="text-xs text-white/40">{creation.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================= */}
      {/* CHAPTER 04 — CONTINUOUS LEARNING */}
      {/* ================================= */}

      <section className="my-20 border-t border-white/15 pt-12">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffde42]">
              Chapter 04 / Continuous Learning
            </span>

            <h2 className="text-3xl font-semibold md:text-5xl lg:text-6xl">
              Beyond The
              <br />
              Classroom.
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-white/50">
              Learning doesn't stop at university. These are some of the
              additional learning experiences I pursued along the way.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {education.certifications.map((certification, index) => (
            <Reveal key={index}>
              <div className="group flex flex-col gap-4">
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={certification.imageUrl}
                    alt={certification.name}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold">
                      {certification.name}
                    </h3>

                    <p className="text-xs text-white/40">
                      Issued by {certification.issuer}
                    </p>
                  </div>

                  <FiArrowUpRight className="shrink-0 text-xl text-[#ffde42]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================= */}
      {/* CLOSING */}
      {/* ================================= */}

      <Reveal>
        <section className="my-20 border-t border-white/15 py-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffde42]">
            End of Academic Journey
          </p>

          <h2 className="text-3xl font-semibold md:text-5xl">
            And The Journey
            <br />
            Continues.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50">
            Every experience, collaboration, and challenge became part of the
            journey that shaped who I am today.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold transition hover:border-[#ffde42] hover:text-[#ffde42]"
          >
            Back to About
            <FiArrowUpRight />
          </Link>
        </section>
      </Reveal>
    </Container>
  );
};
