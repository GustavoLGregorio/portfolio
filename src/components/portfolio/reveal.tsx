"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import * as React from "react";

interface RevealProps extends React.PropsWithChildren {
  className?: string;
  delay?: number;
  /** Translate offset on enter. */
  y?: number;
  as?: "div" | "section" | "li" | "span";
}

/**
 * Subtle, accessible entrance animation. Respects prefers-reduced-motion and
 * is intentionally tiny (14px / 0.5s) so it never harms UX or perceived perf.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
