"use client";

import { motion } from "framer-motion";

interface FoldPanelProps {
  position: "top" | "bottom";
  isUnfolded: boolean;
  duration: number;
  children: React.ReactNode;
}

export function FoldPanel({
  position,
  isUnfolded,
  duration,
  children,
}: FoldPanelProps) {
  const isTop = position === "top";

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        perspective: "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        initial={{
          rotateX: isTop ? -180 : 180,
        }}
        animate={{
          rotateX: isUnfolded ? 0 : isTop ? -180 : 180,
        }}
        transition={{
          duration: duration / 1000,
          // Custom easing: slow start, slight hesitation, then smooth finish
          ease: [0.23, 0.02, 0.13, 1],
        }}
        style={{
          transformOrigin: isTop ? "bottom center" : "top center",
          backfaceVisibility: "hidden",
        }}
      >
        {children}

        {/* Fold shadow — more dramatic */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: isUnfolded ? 0 : 0.5 }}
          transition={{ duration: duration / 1000, ease: "easeOut" }}
          style={{
            background: isTop
              ? "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.08) 40%, transparent 100%)"
              : "linear-gradient(to top, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.08) 40%, transparent 100%)",
          }}
        />
      </motion.div>
    </div>
  );
}
