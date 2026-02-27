"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SkipAnimation } from "./SkipAnimation";
import { usePageTurnAnimation, TIMING } from "./useUnfoldAnimation";
import { CoverPage } from "@/components/newspaper/CoverPage";
import { PastoralScene } from "./PastoralScene";
import { PageTurnPreview } from "./PageTurnPreview";

interface NewspaperUnfoldProps {
  onComplete: () => void;
}

export function NewspaperUnfold({ onComplete }: NewspaperUnfoldProps) {
  const { phase, start, skip } = usePageTurnAnimation();

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (phase === "done") {
      onComplete();
    }
  }, [phase, onComplete]);

  const sceneVisible = phase !== "hidden";
  const paperVisible =
    phase !== "hidden" && phase !== "scene-in";

  const isPageTurning =
    phase === "page-turn" ||
    phase === "reveal-pause" ||
    phase === "zoom-in";

  const isPageLifting = phase === "page-lift";

  const isZooming = phase === "zoom-in";

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Pastoral background */}
          <PastoralScene visible={sceneVisible} />

          {/* Newspaper on the table */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative"
              style={{
                perspective: "1800px",
                width: "min(52vh, 80vw)",
                aspectRatio: "1 / 1.414",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={
                isZooming
                  ? { scale: [1, 2.5], opacity: [1, 0], y: 0 }
                  : paperVisible
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
              }
              transition={
                isZooming
                  ? { duration: TIMING.zoomIn / 1000, ease: [0.4, 0, 0.2, 1] }
                  : { duration: 0.8, ease: "easeOut" }
              }
            >
              {/* Shadow under newspaper */}
              <div
                className="absolute -inset-3 -bottom-4 rounded-sm opacity-30 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 60%, rgba(30,20,10,0.5) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />

              {/* The newspaper "stack" — back page (Japanese preview) is always behind */}
              <div className="relative" style={{ transformStyle: "preserve-3d" }}>
                {/* BACK PAGE — Japanese article (visible after page turns) */}
                <div className="relative z-0 rounded-sm overflow-hidden shadow-lg">
                  <PageTurnPreview />
                </div>

                {/* FRONT PAGE — English cover (this page turns) */}
                <motion.div
                  className="absolute inset-0 z-10 rounded-sm overflow-hidden shadow-xl"
                  style={{
                    transformOrigin: "left center",
                    backfaceVisibility: "hidden",
                    transformStyle: "preserve-3d",
                  }}
                  animate={
                    isPageTurning
                      ? { rotateY: -180 }
                      : isPageLifting
                        ? { rotateY: -8 }
                        : { rotateY: 0 }
                  }
                  transition={
                    isPageTurning
                      ? {
                          duration: TIMING.pageTurn / 1000,
                          ease: [0.25, 0.1, 0.15, 1],
                        }
                      : isPageLifting
                        ? {
                            duration: TIMING.pageLift / 1000,
                            ease: "easeInOut",
                          }
                        : { duration: 0.3 }
                  }
                >
                  <CoverPage />

                  {/* Page turning shadow */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    animate={{
                      opacity: isPageTurning ? 0.3 : isPageLifting ? 0.08 : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    style={{
                      background:
                        "linear-gradient(to right, transparent 60%, rgba(0,0,0,0.3) 100%)",
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Skip button */}
          <SkipAnimation onSkip={skip} visible={true} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
