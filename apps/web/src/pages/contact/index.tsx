import { Container } from "@/components/Container";
import { contact } from "@/data/contact";
import { FiArrowUpRight } from "react-icons/fi";

export const ContactPage = () => {
  return (
    <Container>
      <div className="flex flex-col items-center gap-2 md:gap-3">
        <img
          src="/img/avatar.png"
          alt="avatar"
          className="size-20 bg-zinc-900 rounded-full"
        />
        <p className="text-white font-semibold text-xl md:text-3xl">
          Let's work together?
        </p>
        <p className="text-gray-400 text-center text-xs md:text-base">
          Write to me, I will tell you in detail about how I raised the
          conversion rate by 70%
        </p>
      </div>
      <div className="mt-20 md:px-10 grid grid-cols-2 md:flex md:flex-row md:justify-between gap-4">
        {contact.map((c) => (
          <div className="text-white flex items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#191919] rounded-full flex items-center justify-center shrink-0">
              {c.node}
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm md:text-base text-gray-200">{c.title}</p>
              <a
                href={c.href}
                className="group flex items-center gap-1 text-button-primary text-xs md:text-sm">
                <span className="font-light">{c.hrefTitle}</span>
                <FiArrowUpRight className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};
