"use client";

import { motion } from "framer-motion";

type LoadingSpinnerProps = {
  size?: "sm" | "md" | "lg";
  label?: string;
};

const SIZE_MAP: Record<string, number> = {
  sm: 24,
  md: 40,
  lg: 64,
};

export default function LoadingSpinner({
  size = "md",
  label = "Loading...",
}: LoadingSpinnerProps) {
  const px = SIZE_MAP[size];

  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status">
      <div className="relative" style={{ width: px, height: px }}>
        {/* Outer pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full spinner-ring"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, #d946ef, transparent)",
          }}
        />
        {/* Inner solid circle */}
        <motion.div
          className="absolute inset-1 rounded-full"
          style={{
            background: "linear-gradient(135deg, #d946ef 0%, #ec4899 100%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        />
        {/* Center dot */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        >
          <div
            className="rounded-full bg-white dark:bg-fuchsia-950"
            style={{ width: px * 0.25, height: px * 0.25 }}
          />
        </motion.div>
      </div>
      {label && (
        <p className="text-xs font-medium text-fuchsia-600 dark:text-fuchsia-300 animate-pulse">
          {label}
        </p>
      )}
    </div>
  );
}
