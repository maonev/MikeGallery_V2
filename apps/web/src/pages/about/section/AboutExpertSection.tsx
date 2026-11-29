import { Link } from "react-router";
import { Container } from "@/components/Container";
import { Paths } from "@/routes/paths";
import { SERVICES } from "@/data/services";

export const ServicesSection = () => (
  <section className="py-16 md:py-24">
    <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-3xl font-semibold text-white md:text-5xl">
          What I do
        </h2>
        <p className="max-w-xs text-sm leading-relaxed text-white/60">
          The four areas I work on, from the initial sketch to the live website.
        </p>
        <Link
          to={Paths.CONTACT}
          className="w-fit text-sm font-semibold text-button-primary underline decoration-2 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-button-primary">
          Start a project
        </Link>
      </div>

      <ul className="divide-y divide-white/15 border-b border-white/15">
        {SERVICES.map((service) => (
          <li
            key={service.id}
            className="grid gap-3 py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 md:py-10">
            <h3 className="text-2xl font-semibold text-white md:text-3xl">
              {service.title}
            </h3>
            <div className="flex flex-col gap-3">
              <p className="max-w-prose text-sm leading-relaxed text-white/70 md:text-base">
                {service.description}
              </p>
              <p className="shimmer text-xs text-white/60 md:text-sm ">
                {service.deliverables}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);
