import { Outlet, useLocation } from "react-router";
import { motion, useReducedMotion } from "motion/react";

import ElectricLogo from "@/components/ui/ElectricLogo";
import { CircleLetterC } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export const AuthLayout = () => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion ? false : { opacity: 0, y: 24 };

  return (
    <main className="relative min-h-svh overflow-hidden bg-black lg:grid lg:grid-cols-2">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-125 w-125 rounded-full bg-button-primary/6 blur-[150px]" />

        <div className="absolute -bottom-40 right-0 h-100 w-100 rounded-full bg-button-primary/4 blur-[150px]" />
      </div>

      {/* LEFT: BRANDING */}
      <section className="relative flex min-h-[250px] flex-col items-center justify-center border-b border-white/[0.06] px-6 py-8 lg:min-h-svh lg:border-b-0 lg:border-r lg:px-12">
        {/* Logo */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.85,
                }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            ease: EASE,
          }}
          className="relative flex items-center justify-center">
          <div className="absolute h-48 w-48 rounded-full bg-button-primary/10 blur-[90px] lg:h-80 lg:w-80" />

          <div className="relative aspect-square w-40 sm:w-48 lg:w-[min(26rem,38vw)]">
            <ElectricLogo
              src="/favicon.svg"
              color="#ffde42"
              glowColor="#ffde42"
              scale={0.6}
              strands={4}
              bend={0.6}
              crackle={1.5}
              arcs={1}
              speed={2.5}
              interactive
              intensity={1}
              glow={1.15}
              thickness={1.5}
              flicker={0.6}
              fill={0.4}
              cursorIntensity={0.15}
              cursorRadius={40}
            />
          </div>
        </motion.div>

        {/* Branding Text */}
        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: shouldReduceMotion ? 0 : 0.2,
            ease: EASE,
          }}
          className="hidden max-w-md text-center lg:block">
          <h1 className="text-4xl font-semibold tracking-tight">
            Welcome to
            <span className="block text-button-primary">
              something extraordinary.
            </span>
          </h1>

          <p className="mt-5 text-sm leading-7 text-neutral-500">
            Your space to create, connect, and bring your ideas to life.
            Everything starts here.
          </p>
        </motion.div>

        {/* Copyright */}
        <div className="lg:flex lg:gap-1 lg:items-center absolute bottom-8 hidden text-xs text-neutral-600">
          <span>
            <CircleLetterC size={10} />
          </span>{" "}
          {new Date().getFullYear()} MikeGallery. All rights reserved.
        </div>
      </section>

      {/* RIGHT: AUTH */}
      <section className="relative flex min-h-[calc(100svh-250px)] items-center justify-center px-6 py-12 sm:px-10 lg:min-h-svh lg:px-12">
        <motion.div
          key={location.pathname}
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: shouldReduceMotion ? 0 : 0.12,
            ease: EASE,
          }}
          className="relative z-10 w-full max-w-[430px]">
          <Outlet />
        </motion.div>
      </section>
    </main>
  );
};
