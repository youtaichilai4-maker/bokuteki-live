"use client";

import { motion } from "framer-motion";

interface PastoralSceneProps {
  visible: boolean;
}

/**
 * Cinematic American ranch morning scene.
 * Inspired by Days of Heaven / RDR2 golden hour palette.
 * All CSS — no image assets.
 */
export function PastoralScene({ visible }: PastoralSceneProps) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* 1. Sky gradient — 5-zone morning golden hour */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg,
            #2c3e6b 0%,
            #5a7499 12%,
            #7b9ec8 22%,
            #c8a96e 38%,
            #e8b84a 48%,
            #f2a649 55%,
            #ffd97d 62%,
            #ffe0b2 68%,
            #d4a558 80%,
            #8b7042 100%
          )`,
        }}
      />

      {/* 2. Sun glow — radial bloom from off-screen top-right */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(
            ellipse 120% 60% at 78% -5%,
            rgba(255, 200, 80, 0.35) 0%,
            rgba(255, 160, 60, 0.18) 25%,
            rgba(255, 130, 40, 0.08) 45%,
            transparent 65%
          )`,
        }}
      />

      {/* 3. Crepuscular light rays */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `conic-gradient(
            from -15deg at 78% -8%,
            transparent 0deg,
            rgba(255, 220, 100, 0.06) 3deg,
            transparent 7deg,
            rgba(255, 210, 80, 0.04) 11deg,
            transparent 16deg,
            rgba(255, 215, 90, 0.05) 20deg,
            transparent 25deg,
            rgba(255, 200, 70, 0.03) 30deg,
            transparent 36deg,
            rgba(255, 225, 110, 0.04) 42deg,
            transparent 48deg,
            transparent 360deg
          )`,
          maskImage:
            "radial-gradient(ellipse 100% 80% at 78% 0%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 80% at 78% 0%, black 0%, transparent 70%)",
        }}
      />

      {/* 4. Far hills — blue-grey, desaturated (aerial perspective) */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "32%",
          height: "18%",
          background: `linear-gradient(180deg,
            transparent 0%,
            #8fa3b1 30%,
            #7a8c78 60%,
            #6e7f5e 100%
          )`,
          borderRadius: "45% 55% 0 0 / 100% 100% 0 0",
          filter: "blur(2px) saturate(0.4) brightness(1.15)",
        }}
      />

      {/* 5. Mid-ground hills — muted sage */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "26%",
          height: "18%",
          background: `linear-gradient(180deg,
            transparent 0%,
            #7a8c68 40%,
            #6a7a55 70%,
            #5a6b45 100%
          )`,
          borderRadius: "55% 40% 0 0 / 80% 100% 0 0",
          filter: "blur(0.5px) saturate(0.7)",
        }}
      />

      {/* 6. Ground haze — warm amber at horizon */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "25%",
          height: "20%",
          background: `linear-gradient(180deg,
            transparent 0%,
            rgba(255, 210, 130, 0.08) 30%,
            rgba(255, 185, 80, 0.18) 60%,
            rgba(200, 150, 60, 0.12) 100%
          )`,
        }}
      />

      {/* 7. Fence — posts with 3 rails, slight perspective */}
      <div className="absolute left-0 right-0" style={{ bottom: "28%", height: "12%" }}>
        {/* Fence posts — dark aged wood, irregular spacing */}
        {[12, 20, 28, 37, 46, 56, 65, 74, 83, 91].map((left, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${left}%`,
              bottom: "0%",
              width: "3px",
              height: `${52 + (i % 3) * 4}%`,
              background: "linear-gradient(180deg, #3a2810 0%, #4a3520 50%, #3a2810 100%)",
              borderRadius: "1px",
              opacity: 0.5 - i * 0.02,
              transform: `rotate(${(i % 3 - 1) * 0.5}deg)`,
            }}
          />
        ))}
        {/* Top rail */}
        <div
          className="absolute left-[12%] right-[8%]"
          style={{
            bottom: "42%",
            height: "2px",
            background: "linear-gradient(90deg, rgba(110,90,58,0.4) 0%, rgba(90,70,42,0.35) 50%, rgba(110,90,58,0.3) 100%)",
          }}
        />
        {/* Middle rail */}
        <div
          className="absolute left-[12%] right-[8%]"
          style={{
            bottom: "26%",
            height: "2px",
            background: "linear-gradient(90deg, rgba(110,90,58,0.35) 0%, rgba(90,70,42,0.3) 50%, rgba(110,90,58,0.25) 100%)",
          }}
        />
        {/* Bottom rail */}
        <div
          className="absolute left-[12%] right-[8%]"
          style={{
            bottom: "10%",
            height: "2px",
            background: "linear-gradient(90deg, rgba(110,90,58,0.3) 0%, rgba(90,70,42,0.25) 50%, rgba(110,90,58,0.2) 100%)",
          }}
        />
      </div>

      {/* 8. Windmill silhouette — far right horizon */}
      <div
        className="absolute opacity-25"
        style={{ right: "8%", bottom: "34%", width: "20px", height: "60px" }}
      >
        {/* Tower */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "3px",
            height: "100%",
            background: "linear-gradient(180deg, #2a1a0a 0%, #3a2515 100%)",
          }}
        />
        {/* Blades (X shape) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: "22px",
            height: "22px",
          }}
        >
          <div className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-[#2a1a0a] rotate-45" />
          <div className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-[#2a1a0a] -rotate-45" />
        </div>
      </div>

      {/* 9. Foreground ground — dark olive, golden-lit patches */}
      <div
        className="absolute left-0 right-0 bottom-0"
        style={{
          height: "28%",
          background: `linear-gradient(180deg,
            #5a6b32 0%,
            #4a5c2a 20%,
            #3d4f22 50%,
            #33421c 100%
          )`,
          borderRadius: "30% 25% 0 0 / 40% 35% 0 0",
        }}
      />

      {/* Golden light on grass */}
      <div
        className="absolute left-0 right-0 bottom-0"
        style={{
          height: "28%",
          background: `radial-gradient(
            ellipse 80% 60% at 65% 20%,
            rgba(200, 170, 60, 0.18) 0%,
            transparent 60%
          )`,
          borderRadius: "30% 25% 0 0 / 40% 35% 0 0",
        }}
      />

      {/* 10. Grass blade texture */}
      <div
        className="absolute left-0 right-0 bottom-0 opacity-15"
        style={{
          height: "20%",
          backgroundImage: `
            repeating-linear-gradient(88deg, transparent, transparent 3px, rgba(180,160,80,0.15) 3px, rgba(180,160,80,0.15) 4px),
            repeating-linear-gradient(92deg, transparent, transparent 5px, rgba(100,120,40,0.1) 5px, rgba(100,120,40,0.1) 6px)
          `,
        }}
      />

      {/* 11. Porch/table surface — horizontal planks with gaps */}
      <div
        className="absolute left-[5%] right-[5%] bottom-0"
        style={{
          height: "18%",
          background: `linear-gradient(180deg,
            #9c7a4a 0%,
            #8B6914 5%,
            #7a5c12 20%,
            #6b4f10 50%,
            #5c430e 100%
          )`,
          borderRadius: "4px 4px 0 0",
          boxShadow: "0 -6px 30px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,200,100,0.1)",
        }}
      />

      {/* Plank gaps */}
      <div
        className="absolute left-[5%] right-[5%] bottom-0 overflow-hidden"
        style={{
          height: "18%",
          borderRadius: "4px 4px 0 0",
        }}
      >
        {[15, 32, 48, 65, 82].map((top, i) => (
          <div
            key={i}
            className="absolute left-0 right-0"
            style={{
              top: `${top}%`,
              height: "1px",
              background: "rgba(0,0,0,0.2)",
            }}
          />
        ))}
        {/* Wood grain */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(1deg, transparent, transparent 10px, rgba(0,0,0,0.08) 10px, rgba(0,0,0,0.08) 11px, transparent 11px, transparent 24px)",
          }}
        />
        {/* Sun highlight on wood */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 60% 10%, rgba(255,200,100,0.12) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* 12. Film grain overlay (SVG feTurbulence) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          mixBlendMode: "overlay",
        }}
      />

      {/* 13. Cinematic vignette — blue-black */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 45%, transparent 35%, rgba(10, 5, 20, 0.55) 100%)",
        }}
      />

      {/* 14. Color grade — warm highlights, cool shadows (Malick split-tone) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg,
            rgba(180, 150, 230, 0.06) 0%,
            transparent 35%,
            rgba(255, 170, 60, 0.08) 100%
          )`,
          mixBlendMode: "soft-light",
        }}
      />
    </motion.div>
  );
}
