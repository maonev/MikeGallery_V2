import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { motion } from "motion/react";
import ElectricLogo from "@/components/ui/ElectricLogo";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const INTRO_MS = 2200;
const EASE = [0.22, 1, 0.36, 1] as const;

export const AuthLayout = () => {
  const location = useLocation();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [introDone, setIntroDone] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), INTRO_MS);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const logoOffset = isDesktop && !introDone ? "25vw" : "0vw";

  const panelStart = isDesktop
    ? { x: "100%", y: "0%" }
    : { x: "0%", y: "100%" };
  const cardStart = isDesktop
    ? { opacity: 0, x: 48, y: 0 }
    : { opacity: 0, x: 0, y: 24 };

  return (
    <div className="dark min-h-svh overflow-clip bg-black text-white">
      <main className="relative flex min-h-svh flex-col lg:grid lg:grid-cols-2">
        <motion.div
          aria-hidden
          initial={false}
          animate={{ x: logoOffset }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: EASE }}
          className="absolute inset-0 flex items-center justify-center lg:static">
          <div className="aspect-square w-64 sm:w-80 lg:w-[min(28rem,40vw)]">
            <ElectricLogo
              src="/favicon.svg"
              color="#3b82f6"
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

        <div className="relative z-10 mt-auto flex items-center justify-center px-6 py-10 lg:mt-0 lg:py-12">
          {introDone && (
            <>
              <motion.div
                aria-hidden
                initial={reduceMotion ? false : panelStart}
                animate={{ x: "0%", y: "0%" }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
                className="absolute inset-0 rounded-t-[2.5rem] border border-white/5 bg-background-secondary lg:rounded-tl-[3rem] lg:rounded-tr-none lg:rounded-bl-[3rem]"
              />

              <motion.div
                key={location.pathname}
                className="relative w-full max-w-md"
                initial={reduceMotion ? false : cardStart}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}>
                <Outlet />
              </motion.div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};
