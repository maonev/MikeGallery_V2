import { Container } from "@/components/Container";
import Lanyard from "@/components/ui/Lanyard";
import { contact } from "@/data/contact";
import { FiArrowUpRight } from "react-icons/fi";

export const ContactPage = () => {
  return (
    <Container>
      {/* <div style={{ width: "100%", height: "600px" }}></div> */}
      <div className="flex flex-col items-center gap-2 md:gap-3">
        {/* <Lanyard
          frontImage="/card-front.png"
          backImage="/card-back.png"
          strapImage="/band.png"
          imageFit="cover"
          cardColor="#ffde42"
          orientation="portrait"
          finish="matte"
          cornerRadius={0.3}
          size={0.6}
          anchor="right"
          strapLength={0.5}
          strapColor="#111111"
          strapWidth={0.65}
          metal="silver"
          gravity={1.8}
          damping={0.5}
          elasticity={0.5}
          breeze={0.5}
          interactive
          intro
        /> */}
        <img
          src="/img/avatar.png"
          alt="avatar"
          className="size-20 bg-blue-200 rounded-full"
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
