"use client";

import { useState, useCallback } from "react";
import { NewspaperUnfold } from "@/components/animation/NewspaperUnfold";
import { FrontPage } from "@/components/newspaper/FrontPage";
import { motion } from "framer-motion";

export default function Home() {
  const [animationDone, setAnimationDone] = useState(false);

  const handleComplete = useCallback(() => {
    setAnimationDone(true);
  }, []);

  return (
    <main>
      {!animationDone && <NewspaperUnfold onComplete={handleComplete} />}

      {animationDone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <FrontPage />
        </motion.div>
      )}
    </main>
  );
}
