import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Container } from "@/components/Container";
import { EXPERIENCES, type Experience } from "@/data/experiences";

const formatPeriod = ({ startYear, endYear }: Experience) =>
  `${startYear}-${endYear ?? "Now"}`;

const TimelineNode = ({
  current,
  className = "",
}: {
  current: boolean;
  className?: string;
}) => (
  <span aria-hidden className={`relative flex size-3 ${className}`}>
    {current && (
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button-primary opacity-75" />
    )}

    <span
      className={`relative inline-flex size-3 rounded-full border-2 ${
        current
          ? "border-button-primary bg-button-primary"
          : "border-white/40 bg-black"
      }`}
    />
  </span>
);

export const ExperienceSection = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    el.scrollLeft = el.scrollWidth;
    updateScrollState();

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollByItem = (direction: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    const item = el.querySelector("li");
    const step = item ? item.getBoundingClientRect().width : el.clientWidth / 2;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="py-16 text-white md:py-24">
      <Container>
        <header className="flex flex-col gap-2">
          <h2 className="text-4xl font-semibold md:text-6xl">Experience</h2>
          <p className="text-sm font-medium text-white/70">
            Little Brief About Myself
          </p>
        </header>

        <hr className="my-8 border-white/20 md:my-10" />

        <div className="mb-10 flex items-center gap-6 text-xs text-white/60 md:mb-14">
          <span className="flex items-center gap-2">
            <TimelineNode current />
            Current
          </span>
          <span className="flex items-center gap-2">
            <TimelineNode current={false} />
            Past
          </span>
        </div>

        <ol
          ref={listRef}
          onScroll={updateScrollState}
          className="flex flex-col md:snap-x md:snap-mandatory md:flex-row md:overflow-x-auto md:scrollbar-none md:[&::-webkit-scrollbar]:hidden">
          {EXPERIENCES.map((experience) => {
            const isCurrent = experience.endYear === null;

            return (
              <li
                key={experience.id}
                className="flex gap-4 md:w-60 md:shrink-0 md:snap-start md:flex-col-reverse md:gap-0">
                <div
                  aria-hidden
                  className="relative w-3 shrink-0 md:mt-5 md:h-3 md:w-full">
                  <span className="absolute left-1.5 top-0 h-full w-px bg-white/15 md:left-0 md:top-0.75 md:h-1.5 md:w-full md:bg-white/10" />
                  <TimelineNode
                    current={isCurrent}
                    className="absolute left-0 top-1 md:top-0"
                  />
                </div>

                <Link
                  to={`/about/work_experience/${experience.slug}`}
                  className="group flex flex-col gap-1 pb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-button-primary md:pb-0">
                  <span className="flex items-center gap-1 text-sm font-semibold transition-colors group-hover:text-button-primary motion-reduce:transition-none">
                    {experience.company}
                    <FiArrowUpRight
                      aria-hidden
                      className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                  <span className="text-xs text-white/60">
                    {experience.role}
                  </span>
                  <span className="text-xs text-white/40">
                    {formatPeriod(experience)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        {(canScrollLeft || canScrollRight) && (
          <div className="mt-10 hidden justify-center md:flex">
            <div className="flex gap-1 rounded-xl bg-white/10 p-1">
              <button
                type="button"
                aria-label="Previous experiences"
                disabled={!canScrollLeft}
                onClick={() => scrollByItem(-1)}
                className="rounded-lg p-2 enabled:hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-button-primary">
                <FiArrowLeft aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next experiences"
                disabled={!canScrollRight}
                onClick={() => scrollByItem(1)}
                className="rounded-lg p-2 enabled:hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-button-primary">
                <FiArrowRight aria-hidden />
              </button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
