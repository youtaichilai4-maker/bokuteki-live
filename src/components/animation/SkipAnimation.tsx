"use client";

import { motion } from "framer-motion";

interface SkipAnimationProps {
  onSkip: () => void;
  visible: boolean;
}

export function SkipAnimation({ onSkip, visible }: SkipAnimationProps) {
  if (!visible) return null;

  return (
    <motion.button
      onClick={onSkip}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.7 }}
      whileHover={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.3 }}
      className="fixed bottom-8 right-8 z-50 px-4 py-2 text-sm text-white/80 bg-white/10 rounded-full skip-btn font-[family-name:var(--font-body)]"
    >
      Skip →
    </motion.button>
  );
}
