"use client";

import { CaptchaMoo } from "@/components/game/CaptchaMoo";

export default function GamePage() {
  return (
    <main className="min-h-screen bg-[#f0f0f0] flex items-center justify-center p-4">
      <CaptchaMoo />
    </main>
  );
}
