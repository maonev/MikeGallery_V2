import { Link } from "react-router";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { Container } from "@/components/Container";

export const NotFoundPage = () => {
  return (
    <Container className="flex min-h-[70svh] items-center justify-center">
      <div className="flex w-full max-w-3xl flex-col gap-8">
        <div className="flex items-center justify-between border-b border-white/20 pb-4">
          <span className="text-xs font-bold tracking-widest text-button-primary">
            YOUR PORTFOLIO
          </span>

          <span className="text-xs text-white/40">ERROR / 404</span>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-8xl font-semibold tracking-tighter text-button-primary md:text-[12rem]">
            404
          </h1>

          <h2 className="text-3xl font-semibold md:text-5xl">Lost in space?</h2>

          <p className="max-w-md text-sm leading-7 text-white/50 md:text-base">
            The page you're looking for doesn't exist or may have been moved to
            another location.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-button-primary px-6 py-3 text-xs font-bold text-black transition hover:scale-105"
          >
            <FiArrowLeft />
            Back to homepage
          </Link>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/60 transition hover:text-button-primary"
          >
            Explore About
            <FiArrowUpRight />
          </Link>
        </div>

        <div className="border-t border-white/10 pt-4">
          <p className="text-[10px] tracking-widest text-white/30">
            PAGE NOT FOUND · 404
          </p>
        </div>
      </div>
    </Container>
  );
};
