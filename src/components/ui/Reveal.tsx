"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  direction?: "up" | "down" | "left" | "right";
  blur?: boolean;
  duration?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  x = 40,
  direction = "up",
  blur = false,
  duration = 0.8,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  const from = {
    up: { x: 0, y },
    down: { x: 0, y: -y },
    left: { x: -x, y: 0 },
    right: { x, y: 0 },
  }[direction];

  const hidden = {
    opacity: 0,
    ...from,
    ...(blur ? { filter: "blur(8px)" } : {}),
  };

  const shown = {
    opacity: 1,
    x: 0,
    y: 0,
    ...(blur ? { filter: "blur(0px)" } : {}),
  };

  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduceMotion ? false : hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
