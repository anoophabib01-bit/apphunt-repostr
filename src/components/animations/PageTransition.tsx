"use client";

import { motion, MotionProps } from "framer-motion";
import { type ReactNode } from "react";

type PageTransitionProps = {
  children: ReactNode;
  className?: string;
};

const defaultVariants: MotionProps["variants"] = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export default function PageTransition({
  children,
  className = "",
}: PageTransitionProps) {
  return (
    <motion.main
      variants={defaultVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.main>
  );
}
