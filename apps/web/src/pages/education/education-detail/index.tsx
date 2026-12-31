import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { EDUCATION } from "@/data/education";
import { ORGANIZATIONS } from "@/data/organization";
import { VOLUNTEERS } from "@/data/volunteer";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { Link, useParams } from "react-router";
import {
  FiArrowUpRight,
  FiCalendar,
  FiMapPin,
  FiBookOpen,
  FiUsers,
  FiHeart,
  FiAward,
} from "react-icons/fi";
import { Paths } from "@/routes/paths";
import { PROJECTS } from "@/data/project";
import { ArrowUpRight } from "lucide-react";

export const EducationDetailPage = () => {
  const { slug } = useParams();

  const education = EDUCATION.find((item) => item.slug === slug);

  if (!education) return <NotFoundPage />;

  const matchesEducation = (educationId: string) =>
    educationId === education.id ||
    (education.slug === "binus-university" && educationId === "binus");

  const organizationActivities = ORGANIZATIONS.filter((org) =>
    matchesEducation(org.educationId),
  );

  const volunteerActivities = VOLUNTEERS.filter((vol) =>
    matchesEducation(vol.educationId),
  );

  const thesisProject = PROJECTS.find((project) => project.isThesis);

  return (
    <Container>
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <section className="border-b border-white/10 pb-16 pt-8 md:pb-20">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-button-primary">
              Education
            </p>

            <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr] md:items-start md:justify-between lg:flex lg:justify-between">
              <div>
                <div className="flex items-center gap-4 md:gap-10">
                  <h1 className="text-3xl font-semibold tracking-tight md:text-6xl">
                    {education.institution}
                  </h1>
                  <img
                    src={education.logo}
                    alt="logo"
                    className="bg-white size-10 md:size-14 lg:size-16 rounded-md object-cover"
                  />
                </div>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 md:text-base">
                  {education.introduction}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <FiBookOpen className="mt-1 shrink-0 text-button-primary" />
                  <div>
                    <p className="text-white/40">Degree</p>
                    <p className="mt-1">{education.degree}</p>
                    <p className="text-white/55">{education.major}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiCalendar className="mt-1 shrink-0 text-button-primary" />
                  <div>
                    <p className="text-white/40">Period</p>
                    <p className="mt-1">{education.period}</p>
                    {education.duration && (
                      <p className="italic text-white/55">
                        {education.duration}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiMapPin className="mt-1 shrink-0 text-button-primary" />
                  <div>
                    <p className="text-white/40">Location</p>
                    <p className="mt-1">{education.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* EXPERIENCES */}
        <section className="py-16 md:py-20">
          <Reveal>
            <div className="mb-10">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-button-primary">
                Beyond Academics
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Experiences & Involvement
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/50">
                Experiences outside the classroom that shaped my perspective,
                skills, and ability to work with others.
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {organizationActivities.map((org) => (
              <Reveal key={org.id}>
                <Link
                  to={Paths.ORGANIZATION(education.slug, org.slug)}
                  className="group grid gap-5 py-7 transition md:grid-cols-[180px_1fr_auto] md:items-center"
                >
                  <div className="flex items-center gap-3 text-sm text-white/40">
                    <FiUsers className="text-button-primary" />
                    Organization
                  </div>

                  <div>
                    <h3 className="text-xl font-medium transition group-hover:text-button-primary md:text-2xl">
                      {org.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-white/50">
                      {org.description}
                    </p>
                  </div>

                  <FiArrowUpRight className="text-xl text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-button-primary" />
                </Link>
              </Reveal>
            ))}

            {volunteerActivities.map((volunteer) => (
              <Reveal key={volunteer.id}>
                <Link
                  to={Paths.VOLUNTEER(education.slug, volunteer.slug)}
                  className="group grid gap-5 py-7 transition md:grid-cols-[180px_1fr_auto] md:items-center"
                >
                  <div className="flex items-center gap-3 text-sm text-white/40">
                    <FiHeart className="text-button-primary" />
                    Volunteer
                  </div>

                  <div>
                    <h3 className="text-xl font-medium transition group-hover:text-button-primary md:text-2xl">
                      {volunteer.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-white/50">
                      {volunteer.description}
                    </p>
                  </div>

                  <FiArrowUpRight className="text-xl text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-button-primary" />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Thesis Project */}
        {thesisProject && (
          <section className="mt-24">
            <Reveal>
              <div className="mb-8">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-button-primary">
                  Academic Project
                </p>

                <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Undergraduate Thesis
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
                  Turning an academic research project into a practical solution
                  for a real-world problem.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <Link
                to={Paths.PROJECTS_DETAIL(thesisProject.slug)}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/2 transition-colors duration-300 hover:border-button-primary/40"
              >
                <div className="grid md:grid-cols-2">
                  {/* Project Image */}
                  <div className="relative aspect-4/3 overflow-hidden bg-white/5 md:aspect-auto">
                    <img
                      src={thesisProject.imageUrl}
                      alt={thesisProject.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      Undergraduate Thesis
                    </span>
                  </div>

                  {/* Project Information */}
                  <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:p-10">
                    <div>
                      <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-white/40">
                        <span>{thesisProject.category}</span>
                        <span className="h-1 w-1 rounded-full bg-white/30" />
                        <span>{thesisProject.year}</span>
                      </div>

                      <h3 className="font-inter text-2xl font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-button-primary md:text-3xl">
                        {thesisProject.title}
                      </h3>

                      <p className="mt-5 whitespace-pre-line text-sm leading-7 text-white/55">
                        {thesisProject.desc.split("\n\n")[0]}
                      </p>
                    </div>

                    <div>
                      {/* Roles */}
                      <div className="mb-6">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/35">
                          My Contribution
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {thesisProject.role.map((role) => (
                            <span
                              key={role}
                              className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mb-8">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/35">
                          Technologies
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {thesisProject.techStack.map((tech) => (
                            <span key={tech} className="text-xs text-white/50">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="flex items-center justify-between border-t border-white/10 pt-5">
                        <span className="text-sm font-medium text-white transition-colors group-hover:text-button-primary">
                          Explore Project
                        </span>

                        <ArrowUpRight
                          size={20}
                          className="text-white/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-button-primary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </section>
        )}

        {/* CERTIFICATIONS */}
        {education.certifications.length > 0 && (
          <section className="border-t border-white/10 py-14">
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <FiAward className="text-button-primary" />
                <h2 className="text-xl font-semibold">Certifications</h2>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {education.certifications.map((certification) => (
                  <div
                    key={certification.id}
                    className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-sm font-medium">
                        {certification.name}
                      </h3>
                      <p className="mt-1 text-xs text-white/40">
                        Issued by {certification.issuer} ({certification.year})
                      </p>
                    </div>

                    <a
                      href={certification.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-white/45 transition hover:text-button-primary"
                    >
                      Certificate
                    </a>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>
        )}

        {/* BACK */}
        <div className="border-t border-white/10 py-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-button-primary"
          >
            Back to About
            <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </Container>
  );
};
