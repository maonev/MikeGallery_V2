import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { EDUCATION } from "@/data/education";
import { ORGANIZATIONS, type Organization } from "@/data/organization";
import { VOLUNTEERS, type Volunteer } from "@/data/volunteer";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { data, Link, useParams } from "react-router";
import { FiArrowLeft, FiCalendar, FiChevronRight } from "react-icons/fi";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";

type ExperienceType = "organization" | "volunteer";

type EducationExperiencePageProps = {
  type: ExperienceType;
};

type ResolvedActivity =
  | { kind: "organization"; data: Organization }
  | { kind: "volunteer"; data: Volunteer };

export const EducationExperiencePage = ({
  type,
}: EducationExperiencePageProps) => {
  const { slug, experienceSlug } = useParams();

  const education = EDUCATION.find((item) => item.slug === slug);
  if (!education) return <NotFoundPage />;

  const matchesEducation = (educationId: string) =>
    educationId === education.id ||
    (education.slug === "binus-university" && educationId === "binus");

  let activity: ResolvedActivity | null = null;

  if (type === "organization") {
    const org = ORGANIZATIONS.find(
      (item) =>
        matchesEducation(item.educationId) && item.slug === experienceSlug,
    );
    if (org) activity = { kind: "organization", data: org };
  } else {
    const vol = VOLUNTEERS.find(
      (item) =>
        matchesEducation(item.educationId) && item.slug === experienceSlug,
    );
    if (vol) activity = { kind: "volunteer", data: vol };
  }

  if (!activity) return <NotFoundPage />;

  const isOrganization = activity.kind === "organization";
  const basePath = `/about/education/${education.slug}`;
  const detailLabel = isOrganization ? "Organization" : "Volunteer";

  return (
    <Container className="text-white">
      <div className="mx-auto max-w-5xl">
        {/* BREADCRUMB */}
        <Reveal>
          <nav className="mb-12 flex flex-wrap items-center gap-2 text-xs text-white/40">
            <Link to="/about" className="transition hover:text-white">
              About
            </Link>
            <FiChevronRight />
            <Link to={basePath} className="transition hover:text-white">
              {education.institution}
            </Link>
            <FiChevronRight />
            <span className="text-button-primary">{activity.data.name}</span>
          </nav>
        </Reveal>

        {/* INTRODUCTION */}
        <Reveal>
          <header className="border-b border-white/10 pb-12 md:pb-16">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-button-primary">
              {detailLabel} / {education.institution}
            </p>

            <div className="flex items-center gap-4 md:gap-8">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                {activity.data.name}
              </h1>
              <img
                src={activity.data.logo}
                alt={`${activity.data.name} logo`}
                className={`rounded-md object-contain ${
                  type === "organization"
                    ? "size-10 md:size-14 lg:size-16"
                    : "h-12 w-auto max-w-40 bg-white p-2"
                }`}
              />
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 md:text-base">
              {activity.data.description}
            </p>

            {activity.data.period && (
              <div className="mt-7 flex items-center gap-2 text-xs text-white/40">
                <FiCalendar />
                {activity.data.period}
              </div>
            )}
          </header>
        </Reveal>

        {/* ORGANIZATION ROLES */}
        {activity.kind === "organization" && activity.data.roles.length > 0 && (
          <section className="py-14 md:py-16">
            <Reveal>
              <div className="mb-8">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-button-primary">
                  My Involvement
                </p>
                <h2 className="text-2xl font-semibold md:text-3xl">
                  Roles & Responsibilities
                </h2>
              </div>
            </Reveal>

            <div className="space-y-12">
              {activity.data.roles.map((role) => (
                <Reveal key={role.id}>
                  <article className="border-t border-white/10 pt-7">
                    <div className="grid gap-7 md:grid-cols-[0.8fr_1.2fr]">
                      <div>
                        <h3 className="text-xl font-semibold">{role.role}</h3>

                        <p className="mt-2 text-sm text-white/50">
                          {role.division}
                        </p>

                        <p className="mt-4 text-xs text-white/35">
                          {role.period}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm leading-7 text-white/55">
                          {role.description}
                        </p>

                        {role.responsibilities.length > 0 && (
                          <div className="mt-7">
                            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/75">
                              Responsibilities
                            </h4>

                            <ul className="space-y-3">
                              {role.responsibilities.map((item, index) => (
                                <li
                                  key={index}
                                  className="flex gap-3 text-sm leading-6 text-white/50"
                                >
                                  <span className="text-button-primary">—</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {role.impact && role.impact.length > 0 && (
                          <div className="mt-7">
                            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/75">
                              Contributions & Impact
                            </h4>

                            <ul className="space-y-3">
                              {role.impact.map((item, index) => (
                                <li
                                  key={index}
                                  className="flex gap-3 text-sm leading-6 text-white/50"
                                >
                                  <span className="text-button-primary">—</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {role.imageUrls.length > 0 && (
                      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {role.imageUrls.map((image) => (
                          <figure
                            key={image.id}
                            className="overflow-hidden rounded-lg border border-white/10"
                          >
                            <img
                              src={image.img}
                              alt={image.alt ?? image.title ?? role.role}
                              loading="lazy"
                              className="aspect-4/3 w-full object-cover"
                            />
                            {(image.title || image.description) && (
                              <figcaption className="space-y-1 p-3">
                                {image.title && (
                                  <p className="text-xs font-medium">
                                    {image.title}
                                  </p>
                                )}
                                {image.description && (
                                  <p className="text-xs leading-5 text-white/40">
                                    {image.description}
                                  </p>
                                )}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}

                    {role.videoLink && (
                      <div className="mt-10">
                        <HeroVideoDialog
                          animationStyle="from-center"
                          videoSrc={role.videoLink}
                          thumbnailSrc="/img/thumbnail.png"
                          thumbnailAlt="Project Demo Video"
                        />
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* VOLUNTEER DETAILS */}
        {activity.kind === "volunteer" && (
          <section className="py-14 md:py-16">
            <Reveal>
              <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-button-primary">
                    My Contribution
                  </p>
                  <h2 className="text-2xl font-semibold md:text-3xl">
                    What I Did
                  </h2>
                </div>

                <div>
                  {activity.data.responsibilities.length > 0 && (
                    <ul className="space-y-4">
                      {activity.data.responsibilities.map((item, index) => (
                        <li
                          key={index}
                          className="flex gap-3 text-sm leading-7 text-white/55"
                        >
                          <span className="text-button-primary">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {activity.data.impact && activity.data.impact.length > 0 && (
                    <div className="mt-10 border-t border-white/10 pt-7">
                      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/75">
                        Impact
                      </h3>

                      <ul className="space-y-3">
                        {activity.data.impact.map((item, index) => (
                          <li
                            key={index}
                            className="text-sm leading-7 text-white/55"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {activity.data.imageUrls.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activity.data.imageUrls.map((image) => (
                  <figure
                    key={image.id}
                    className="overflow-hidden rounded-lg border border-white/10"
                  >
                    <img
                      src={image.img}
                      alt={image.alt ?? image.title ?? activity.data.name}
                      loading="lazy"
                      className="aspect-4/3 w-full object-cover"
                    />
                    {(image.title || image.description) && (
                      <figcaption className="space-y-1 p-3">
                        {image.title && (
                          <p className="text-xs font-medium">{image.title}</p>
                        )}
                        {image.description && (
                          <p className="text-xs leading-5 text-white/40">
                            {image.description}
                          </p>
                        )}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {activity.data.videoLink && (
              <div className="mt-10 w-full">
                <HeroVideoDialog
                  className="w-full"
                  animationStyle="from-center"
                  videoSrc={activity.data.videoLink}
                  thumbnailSrc="/img/thumbnail.png"
                  thumbnailAlt="Project Demo Video"
                />
              </div>
            )}
          </section>
        )}

        {/* BACK NAVIGATION */}
        <Reveal>
          <div className="flex flex-col gap-5 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to={basePath}
              className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-button-primary"
            >
              <FiArrowLeft />
              Back to Education
            </Link>

            <span className="text-xs text-white/30">
              {education.institution} / {detailLabel}
            </span>
          </div>
        </Reveal>
      </div>
    </Container>
  );
};
