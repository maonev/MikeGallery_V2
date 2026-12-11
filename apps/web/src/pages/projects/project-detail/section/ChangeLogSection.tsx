import { useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { CHANGELOG_ENTRIES, type ChangelogEntry } from "@/data/changelog";
import { Reveal } from "@/components/animations/Reveal";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const Disclosure = ({ title, items }: { title: string; items: string[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <div>
      <h4>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-button-primary">
          {title}
          <FiChevronDown
            aria-hidden
            className={`transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </h4>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}>
        <div className="overflow-hidden">
          <ul className="list-disc space-y-2 pb-4 pl-5 text-sm text-white/70">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const ChangelogSection = ({
  entries = CHANGELOG_ENTRIES,
}: {
  entries?: ChangelogEntry[];
}) => (
  <div className="text-white">
    <div className="flex flex-col py-6 gap-4 border-b border-white/50">
      <h2 className="text-white text-4xl font-bold md:text-5xl">Changelog</h2>
      <p className="text-gray-500 text-[10px] font-semibold md:text-xs">
        Detail Changes Of This Project
      </p>
    </div>

    <ol className="mt-10">
      {entries.map((entry) => (
        <Reveal>
          <li key={entry.id} className="grid md:grid-cols-[9rem_1fr]">
            <div className="flex items-center gap-3 pb-6 md:sticky md:top-28 md:flex-col md:items-start md:self-start md:pb-0 md:pr-6">
              <time dateTime={entry.date} className="text-sm text-white/60">
                {dateFormatter.format(new Date(entry.date))}
              </time>
              <span className="rounded-md border border-white/15 px-2.5 py-1 text-sm font-semibold">
                {entry.badge}
              </span>
            </div>

            <article className="relative flex flex-col gap-5 pb-16 md:border-l md:border-white/15 md:pl-10">
              <span
                aria-hidden
                className="absolute left-0 top-3 hidden size-3 -translate-x-1/2 rounded-full bg-white md:block"
              />

              <h3 className="text-2xl font-semibold md:text-3xl">
                {entry.title}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                    {tag}
                  </li>
                ))}
              </ul>

              {entry.image && (
                <img
                  src={entry.image.src}
                  alt={entry.image.alt}
                  loading="lazy"
                  className="aspect-video w-full rounded-xl border border-white/10 object-cover"
                />
              )}

              <ul className="list-disc space-y-2 pl-5 text-sm text-white/70 md:text-base">
                {entry.highlights.map((item) => (
                  <li key={item.lead}>
                    <strong className="font-semibold text-white">
                      {item.lead}
                    </strong>{" "}
                    {item.text}
                  </li>
                ))}
              </ul>

              {entry.details && entry.details.length > 0 && (
                <div className="divide-y divide-white/15">
                  {entry.details.map((detail) => (
                    <Disclosure
                      key={detail.title}
                      title={detail.title}
                      items={detail.items}
                    />
                  ))}
                </div>
              )}
            </article>
          </li>
        </Reveal>
      ))}
    </ol>
  </div>
);
