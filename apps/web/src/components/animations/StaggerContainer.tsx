import { motion } from "motion/react";
import type { ReactNode } from "react";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export const StaggerContainer = ({ children, className }: StaggerProps) => (
  <div className={className}>{children}</div>
);

export const StaggerItem = ({
  children,
  className,
  delay = 0,
}: StaggerProps) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
      once: true,
      amount: 0.1,
    }}
    transition={{
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}>
    {children}
  </motion.div>
);
