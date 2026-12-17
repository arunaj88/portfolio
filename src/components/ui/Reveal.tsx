"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealOptions = { delay?: number; y?: number };

const transition = (delay: number) => ({ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const });

/** Subtle fade-and-rise on first scroll into view. Disabled automatically for reduced motion. */
export function Reveal({ delay = 0, y = 16, children, ...rest }: HTMLMotionProps<"div"> & RevealOptions) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={transition(delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Same as Reveal, rendered as an <li> so lists stay valid HTML. */
export function RevealItem({ delay = 0, y = 16, children, ...rest }: HTMLMotionProps<"li"> & RevealOptions) {
  return (
    <motion.li
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={transition(delay)}
      {...rest}
    >
      {children}
    </motion.li>
  );
}
