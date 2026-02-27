"use client";

import { useState, useCallback } from "react";

export type AnimPhase =
  | "hidden"          // Nothing visible yet
  | "scene-in"        // Pastoral background fades in
  | "paper-in"        // Newspaper appears on the table
  | "settle"          // Newspaper settles, slight shadow
  | "page-lift"       // Page corner lifts slightly (tease)
  | "page-turn"       // Full page turn animation (rotateY)
  | "reveal-pause"    // Pause to see the Japanese page
  | "zoom-in"         // Zoom into the article
  | "done";           // Show full content

export const TIMING = {
  sceneIn: 1000,        // Background fade in
  paperDelay: 400,      // Pause before newspaper appears
  paperIn: 800,         // Newspaper slides/fades in
  settle: 600,          // Settle on table
  pageLift: 800,        // Corner lift tease
  pageTurn: 1600,       // Full page turn (slow, dramatic)
  revealPause: 800,     // Appreciate the revealed page
  zoomIn: 700,          // Zoom into content
} as const;

export type Timing = typeof TIMING;

export function usePageTurnAnimation() {
  const [phase, setPhase] = useState<AnimPhase>("hidden");

  const start = useCallback(() => {
    let t = 200;

    setTimeout(() => setPhase("scene-in"), t);
    t += TIMING.sceneIn;

    setTimeout(() => setPhase("paper-in"), t);
    t += TIMING.paperDelay + TIMING.paperIn;

    setTimeout(() => setPhase("settle"), t);
    t += TIMING.settle;

    setTimeout(() => setPhase("page-lift"), t);
    t += TIMING.pageLift;

    setTimeout(() => setPhase("page-turn"), t);
    t += TIMING.pageTurn;

    setTimeout(() => setPhase("reveal-pause"), t);
    t += TIMING.revealPause;

    setTimeout(() => setPhase("zoom-in"), t);
    t += TIMING.zoomIn;

    setTimeout(() => setPhase("done"), t);
  }, []);

  const skip = useCallback(() => {
    setPhase("done");
  }, []);

  return { phase, start, skip };
}
