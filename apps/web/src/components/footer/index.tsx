import { CircleLetterC } from "lucide-react";
import { Logo } from "../logo";
import {
  FaGithub,
  FaLinkedin,
  FaSquareFacebook,
  FaSquareInstagram,
  FaSquareXTwitter,
} from "react-icons/fa6";
import { CopyButton } from "../ui/copy-button";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="p-8 bg-background-secondary ">
      <div className="flex flex-col gap-5 md:gap-12 w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:text-center">
          <p className="text-button-primary text-xs font-bold font-syne">
            Get in Touch With Us
          </p>
          <div className="flex items-center md:justify-center gap-3 md:gap-4">
            <p className="text-lg underline underline-offset-8 lg:underline-offset-12 decoration-2 md:text-4xl lg:text-5xl font-bold font-syne">
              mikegalleryy@gmail.com
            </p>
            <CopyButton
              value="mikegalleryy@gmail.com"
              className="hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
            />
          </div>
        </div>
        <div className="w-full flex flex-col gap-6 md:items-center md:grid md:grid-cols-3 md:py-6">
          <Logo />

          <div className="text-sm flex flex-col gap-1 md:text-base md:justify-self-center">
            <p className="font-rubik font-bold text-white">Indonesia</p>
            <p className="font-rubik text-zinc-400">(UTC+7)</p>
          </div>

          <div className="flex flex-col gap-2 text-sm md:text-base md:justify-self-end">
            <p className="font-rubik font-bold text-white">
              Let&apos;s connect
            </p>
            <div className="flex items-center gap-3 text-xl text-white">
              <a
                href="https://github.com/maonev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition-opacity hover:opacity-75">
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/michaelvalentinow"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition-opacity hover:opacity-75">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
        <hr className="border-white/20" />
        <p className="flex gap-1 text-xs items-center md:justify-center my-4 font-syne font-bold">
          <span>
            <CircleLetterC size={10} />
          </span>
          {currentYear}. MikeGallery. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
