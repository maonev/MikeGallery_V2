import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import {
  ExpandableScreen,
  ExpandableScreenContent,
  ExpandableScreenTrigger,
} from "@/components/ui/expandable-screen";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/data/contact";
import { cn } from "@/lib/utils";
import { useId } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const formFieldClassName =
  "w-full rounded-lg border-0 bg-primary-foreground px-4 text-primary shadow-none placeholder:text-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm";

export const ContactPage = () => {
  const nameId = useId();
  const emailId = useId();
  const websiteId = useId();
  const companySizeId = useId();
  const messageId = useId();
  return (
    <Container>
      <Reveal>
        <div className="flex flex-col items-center gap-2 md:gap-3">
          <img
            src="/img/avatar.png"
            alt="avatar"
            className="size-20 bg-zinc-900 rounded-full"
          />
          <p className="font-semibold text-xl md:text-3xl">
            Let's work together.
          </p>
          <p className="text-gray-400 text-center text-xs md:text-base">
            Send me a note, and let's talk about how I can help design, build,
            and scale your next software product.
          </p>
        </div>
        <div className="mt-20 md:px-10 grid grid-cols-1 md:flex md:flex-row md:justify-center gap-4 md:gap-20">
          {contact.map((c) => (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#191919] rounded-full flex items-center justify-center shrink-0">
                {c.node}
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm md:text-base text-gray-200">{c.title}</p>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-1 text-button-primary text-xs md:text-sm">
                  <span className="font-light">{c.hrefTitle}</span>
                  <FiArrowUpRight className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      {/* <ExpandableScreen
        layoutId="cta-card"
        triggerRadius="100px"
        contentRadius="24px">
        <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-20">
          <div className="relative z-10 flex flex-col items-center gap-4 text-center sm:gap-6">
            <h1 className="max-w-2xl text-4xl leading-[90%] font-normal tracking-[-0.03em] mix-blend-exclusion sm:text-5xl md:text-6xl lg:text-7xl">
              Join the waitlist
            </h1>
            <p className="max-w-2xl px-4 text-base leading-[160%] sm:text-lg md:text-xl">
              Be among the first to experience our next-generation platform. Get
              early access to exclusive features and help shape the future of
              productivity.
            </p>
            <ExpandableScreenTrigger>
              <div className="bg-button-primary font-bold h-15 px-6 py-3 text-lg tracking-[-0.01em] sm:px-8 sm:text-xl">
                Get early access
              </div>
            </ExpandableScreenTrigger>
          </div>
        </div>

        <ExpandableScreenContent className="bg-button-primary">
          <div className="relative z-10 mx-auto flex h-full w-full max-w-275 flex-col items-center gap-8 p-6 sm:p-10 lg:flex-row lg:gap-16 lg:p-16">
            <div className="flex w-full flex-1 flex-col justify-center space-y-3">
              <h2 className="text-3xl leading-none font-medium tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Reserve your spot
              </h2>
              <div className="space-y-4 pt-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-primary-foreground/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg sm:h-12 sm:w-12">
                    <svg
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">
                      <title>Icon</title>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm leading-[150%] sm:text-base">
                      Get priority access to new features and updates before
                      public release.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-primary-foreground/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg sm:h-12 sm:w-12">
                    <svg
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">
                      <title>Icon</title>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm leading-[150%] sm:text-base">
                      Join a community of early adopters and help influence our
                      product roadmap.
                    </p>
                  </div>
                </div>
              </div>
              <div className="border-primary-foreground/20 mt-6 border-t pt-6 sm:mt-8 sm:pt-8">
                <p className="mb-4 text-lg leading-[150%] sm:text-xl lg:text-2xl">
                  The waitlist has been a game-changer for our workflow. Highly
                  recommend joining early.
                </p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div>
                    <p className="text-base sm:text-lg lg:text-xl">
                      Alex Rivera
                    </p>
                    <p className="text-sm sm:text-base">Early Access Member</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex-1">
              <form className="space-y-4 sm:space-y-5">
                <div>
                  <Label
                    htmlFor={nameId}
                    className="mb-2 block font-mono text-[10px] font-normal tracking-[0.5px] uppercase">
                    FULL NAME <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    type="text"
                    id={nameId}
                    name="name"
                    className={cn(formFieldClassName, "h-10 py-2.5")}
                  />
                </div>
                <div>
                  <Label
                    htmlFor={emailId}
                    className="mb-2 block font-mono text-[10px] font-normal tracking-[0.5px] uppercase">
                    EMAIL *
                  </Label>
                  <Input
                    type="email"
                    id={emailId}
                    name="email"
                    className={cn(formFieldClassName, "h-10 py-2.5")}
                  />
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex-1">
                    <Label
                      htmlFor={websiteId}
                      className="mb-2 block font-mono text-[10px] font-normal tracking-[0.5px] uppercase">
                      USE CASE
                    </Label>
                    <Input
                      type="text"
                      id={websiteId}
                      name="use-case"
                      placeholder="e.g., Project management, Team collaboration"
                      className={cn(formFieldClassName, "h-10 py-2.5")}
                    />
                  </div>
                  <div className="w-full sm:w-32">
                    <Label
                      htmlFor={companySizeId}
                      className="mb-2 block font-mono text-[10px] font-normal tracking-[0.5px] uppercase">
                      TEAM SIZE
                    </Label>
                    <Select name="team-size">
                      <SelectTrigger
                        id={companySizeId}
                        className={cn(formFieldClassName, "h-10 py-2.5")}>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Solo</SelectItem>
                        <SelectItem value="2-5">2-5</SelectItem>
                        <SelectItem value="6-20">6-20</SelectItem>
                        <SelectItem value="21-50">21-50</SelectItem>
                        <SelectItem value="50+">50+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor={messageId}
                    className="mb-2 block font-mono text-[10px] font-normal tracking-[0.5px] uppercase">
                    WHAT ARE YOU MOST EXCITED ABOUT?
                  </Label>
                  <Textarea
                    id={messageId}
                    name="excited-about"
                    rows={3}
                    placeholder="Tell us what features you're looking forward to..."
                    className={cn(formFieldClassName, "resize-none py-3")}
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-10 w-full rounded-full px-8 py-2.5 font-medium tracking-[-0.03em] transition-colors">
                  Join waitlist
                </Button>
              </form>
            </div>
          </div>
        </ExpandableScreenContent>
      </ExpandableScreen> */}
    </Container>
  );
};
