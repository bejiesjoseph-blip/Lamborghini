"use client";

import React, { useState } from "react";
import { MotionValue, motion, useTransform, useReducedMotion, useMotionValueEvent } from "framer-motion";
import { carData } from "@/data/carData";
import { openInquiryEmail } from "@/lib/contact";

interface LamborghiniExperienceProps {
  scrollYProgress: MotionValue<number>;
}

const HUD_PHASES = [
  { id: "models", code: "01", label: "HERO" },
  { id: "aerodynamics", code: "02", label: "AERO" },
  { id: "powertrain", code: "03", label: "POWER" },
] as const;

export const LamborghiniExperience: React.FC<LamborghiniExperienceProps> = ({
  scrollYProgress,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const yOffset = shouldReduceMotion ? 0 : 40;
  const [activePhase, setActivePhase] = useState<number>(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextPhase = latest <= 0.32 ? 0 : latest <= 0.66 ? 1 : 2;
    setActivePhase((prev) => (prev === nextPhase ? prev : nextPhase));
  });

  // Phase 1: HERO (0% to 33%)
  // Visible early, begins fade out as we cross 22% -> 33%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22, 0.32], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.22, 0.32], [0, 0, -yOffset]);

  // Scroll cue fades out immediately once user starts scrolling
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Phase 2: AERODYNAMICS (33% to 66%)
  // Fades in 30% -> 36%, peaks, then fades out 58% -> 66%
  const aeroOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.38, 0.58, 0.66],
    [0, 1, 1, 0]
  );
  const aeroY = useTransform(
    scrollYProgress,
    [0.3, 0.38, 0.58, 0.66],
    [yOffset, 0, 0, -yOffset]
  );

  // Phase 3: POWERTRAIN (66% to 100%)
  // Fades in 63% -> 72%, stays visible until 100%
  const powerOpacity = useTransform(scrollYProgress, [0.63, 0.72, 1], [0, 1, 1]);
  const powerY = useTransform(scrollYProgress, [0.63, 0.72, 1], [yOffset, 0, 0]);

  // Dynamic Scroll Progress Gauge for HUD Telemetry
  const scrollPct = useTransform(scrollYProgress, (v) =>
    Math.round(Math.min(Math.max(v, 0), 1) * 100)
  );
  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none overflow-hidden">
      {/* Sci-Fi Motorsport HUD Scanline Texture */}
      <div className="absolute inset-0 hud-scanline opacity-30 pointer-events-none" />

      {/* Global Motorsport HUD Grid & Corner Accents */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 pointer-events-none border border-[#202020]/40">
        {/* Top-Left Reticle */}
        <div className="absolute -top-1.5 -left-1.5 w-6 h-6 border-t-2 border-l-2 border-lamborghini-yellow box-glow-yellow-sm" />
        {/* Top-Right Reticle */}
        <div className="absolute -top-1.5 -right-1.5 w-6 h-6 border-t-2 border-r-2 border-lamborghini-yellow box-glow-yellow-sm" />
        {/* Bottom-Left Reticle */}
        <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 border-b-2 border-l-2 border-lamborghini-yellow box-glow-yellow-sm" />
        {/* Bottom-Right Reticle */}
        <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 border-b-2 border-r-2 border-lamborghini-yellow box-glow-yellow-sm" />

        {/* Global HUD Status Bar (Top) */}
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[10px] sm:text-xs font-orbitron tracking-[0.25em] text-[#808080]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lamborghini-yellow animate-ping" />
            <span className="text-lamborghini-yellow font-bold">SYSTEM ACTIVE</span>
            <span className="hidden sm:inline text-neutral-500">{"// TELEMETRY ONLINE"}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-neutral-400">
              FRAME SYNC: 240 FPS MASTER
            </span>
            <div className="flex items-center gap-1.5 bg-[#141414]/80 px-2.5 py-1 border border-[#202020]">
              <span className="text-neutral-400">ROTATION</span>
              <motion.span className="text-lamborghini-yellow font-bold min-w-[28px] text-right">
                {scrollPct}
              </motion.span>
              <span className="text-lamborghini-yellow">%</span>
            </div>
          </div>
        </div>

        {/* Global HUD Bottom Status Bar */}
        <div className="absolute bottom-3 left-4 right-4 hidden sm:flex items-center justify-between text-[9px] sm:text-[10px] font-orbitron tracking-[0.3em] text-[#8C8C8C]">
          <div>AERODYNAMICS // HPEV HYBRID PROPULSION</div>
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            className="flex items-center gap-2 text-lamborghini-yellow font-semibold tracking-[0.3em]"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="inline-block animate-bounce">↓</span>
          </motion.div>
          <div>REVUELTO // SANT&apos;AGATA BOLOGNESE</div>
        </div>

        {/* Right-edge Interactive Vertical Phase Stepper */}
        <nav
          aria-label="Scroll phase navigation"
          className="hidden md:flex flex-col items-end gap-3 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-auto z-20"
        >
          {HUD_PHASES.map((phase, idx) => {
            const isActive = activePhase === idx;
            return (
              <a
                key={phase.id}
                href={`#${phase.id}`}
                aria-label={`Jump to ${phase.label} phase`}
                aria-current={isActive ? "step" : undefined}
                className="group flex items-center gap-2 py-0.5 focus:outline-none"
              >
                <span
                  className={`text-[9px] font-orbitron tracking-[0.25em] transition-colors duration-200 ${
                    isActive
                      ? "text-lamborghini-yellow font-bold"
                      : "text-neutral-500 group-hover:text-neutral-200"
                  }`}
                >
                  {phase.code} {phase.label}
                </span>
                <span
                  className={`w-2 h-2 border transition-all duration-200 ${
                    isActive
                      ? "bg-lamborghini-yellow border-lamborghini-yellow scale-110 box-glow-yellow-sm"
                      : "bg-[#141414] border-neutral-600 group-hover:border-lamborghini-yellow"
                  }`}
                />
              </a>
            );
          })}

          <div className="w-[2px] h-20 bg-[#202020] relative overflow-hidden mr-[3px] mt-1">
            <motion.div
              style={{ scaleY: progressScaleY, transformOrigin: "top" }}
              className="w-full h-full bg-lamborghini-yellow box-glow-yellow-sm"
            />
          </div>
        </nav>
      </div>

      {/* =========================================================================
          PHASE 1: HERO (0% - 33%)
         ========================================================================= */}
      <motion.div
        style={{
          opacity: heroOpacity,
          y: heroY,
          pointerEvents: activePhase === 0 ? "auto" : "none",
        }}
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-12 md:p-16 lg:p-20 z-10"
      >
        {/* Empty top slot to respect header space */}
        <div className="h-16 md:h-20" />

        {/* Hero Center-Left Content */}
        <div className="max-w-2xl mt-auto mb-10 sm:mb-14">
          {/* Eyebrow with motorsport hash tag */}
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-8 bg-lamborghini-yellow" />
            <span className="font-orbitron text-xs sm:text-sm tracking-[0.35em] text-lamborghini-yellow font-semibold">
              {carData.hero.eyebrow}
            </span>
          </div>

          {/* Model Title */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-orbitron font-extrabold tracking-tight text-white mb-2 leading-none uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            {carData.hero.model}
          </h1>

          {/* Description */}
          <p className="font-rajdhani text-lg sm:text-2xl font-medium text-neutral-300 tracking-wide max-w-xl mb-6 leading-relaxed">
            {carData.hero.description}
          </p>

          {/* Price Tag Box */}
          <div className="inline-block bg-[#141414]/90 border border-[#202020] border-l-2 border-l-lamborghini-yellow px-4 py-2 mb-8 backdrop-blur-md">
            <div className="flex items-baseline gap-2">
              <span className="font-orbitron text-xs tracking-[0.2em] text-[#808080]">
                STARTING AT
              </span>
              <span className="font-orbitron text-xl sm:text-2xl font-bold text-white tracking-wider">
                {carData.hero.price}
              </span>
            </div>
            <p className="text-[10px] font-rajdhani text-neutral-400 tracking-wider">
              *{carData.hero.priceDisclaimer}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#specifications"
              className="pointer-events-auto px-6 py-3 font-orbitron text-xs sm:text-sm font-bold tracking-[0.25em] text-black bg-lamborghini-yellow hover:bg-bright-yellow transition-all duration-300 box-glow-yellow transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                clipPath:
                  "polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)",
              }}
            >
              {carData.hero.ctaPrimary}
            </a>

            <button
              type="button"
              onClick={() => openInquiryEmail()}
              className="pointer-events-auto px-6 py-3 font-orbitron text-xs sm:text-sm font-semibold tracking-[0.25em] text-white bg-black/60 hover:bg-[#202020] border border-[#303030] hover:border-lamborghini-yellow transition-all duration-300 backdrop-blur-md cursor-pointer"
              style={{
                clipPath:
                  "polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)",
              }}
            >
              {carData.hero.ctaSecondary}
            </button>
          </div>
        </div>

        {/* Hero Bottom Telemetry Grid */}
        <div className="hidden lg:grid grid-cols-4 gap-4 bg-[#0B0B0B]/80 border border-[#202020] backdrop-blur-md p-4">
          {carData.hero.telemetry.map((item) => (
            <div key={item.label} className="border-l border-[#202020] pl-3 first:border-0">
              <div className="text-[10px] font-orbitron tracking-[0.2em] text-neutral-400 uppercase">
                {item.label}
              </div>
              <div className="text-xs sm:text-sm font-orbitron font-bold text-white tracking-wider">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* =========================================================================
          PHASE 2: AERODYNAMICS (33% - 66%)
         ========================================================================= */}
      <motion.div
        style={{
          opacity: aeroOpacity,
          y: aeroY,
          pointerEvents: activePhase === 1 ? "auto" : "none",
        }}
        className="absolute inset-0 flex flex-col justify-center items-end p-6 sm:p-12 md:p-16 lg:p-20 z-10"
      >
        <div className="max-w-xl w-full bg-[#0B0B0B]/85 border border-[#202020] border-r-2 border-r-lamborghini-yellow p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
          {/* Top telemetry badge */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#202020]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-lamborghini-yellow" />
              <span className="font-orbitron text-xs tracking-[0.3em] text-lamborghini-yellow font-bold">
                PHASE 02 // DYNAMICS
              </span>
            </div>
            <span className="font-orbitron text-[11px] text-neutral-400 tracking-widest">
              CFD OPTIMIZED
            </span>
          </div>

          <span className="font-orbitron text-xs sm:text-sm tracking-[0.3em] text-neutral-400 font-semibold uppercase">
            {carData.aerodynamics.eyebrow}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-orbitron font-extrabold text-white tracking-tight leading-tight mt-1 mb-2">
            {carData.aerodynamics.title}
          </h2>

          <div className="inline-block px-3 py-1 bg-lamborghini-yellow/10 border border-lamborghini-yellow/30 text-lamborghini-yellow font-orbitron text-xs tracking-[0.2em] font-semibold mb-4">
            {carData.aerodynamics.highlight}
          </div>

          <p className="font-rajdhani text-base sm:text-lg text-neutral-300 font-normal leading-relaxed mb-6">
            {carData.aerodynamics.description}
          </p>

          {/* Technical Telemetry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#202020]">
            {carData.aerodynamics.technicalLabels.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#141414]/90 p-2.5 border border-[#202020] hover:border-lamborghini-yellow/40 transition-colors"
              >
                <div className="text-[10px] font-orbitron tracking-[0.2em] text-[#808080]">
                  {item.key}
                </div>
                <div className="text-xs sm:text-sm font-orbitron font-semibold text-white tracking-wider mt-0.5">
                  {item.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* =========================================================================
          PHASE 3: POWERTRAIN (66% - 100%)
         ========================================================================= */}
      <motion.div
        style={{
          opacity: powerOpacity,
          y: powerY,
          pointerEvents: activePhase === 2 ? "auto" : "none",
        }}
        className="absolute inset-0 flex flex-col justify-center items-start p-6 sm:p-12 md:p-16 lg:p-20 z-10"
      >
        <div className="max-w-xl w-full bg-[#0B0B0B]/85 border border-[#202020] border-l-2 border-l-lamborghini-yellow p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
          {/* Header Status */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#202020]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-lamborghini-yellow animate-pulse" />
              <span className="font-orbitron text-xs tracking-[0.3em] text-lamborghini-yellow font-bold">
                PHASE 03 // PROPULSION
              </span>
            </div>
            <span className="font-orbitron text-[11px] text-neutral-400 tracking-widest">
              HPEV ARCHITECTURE
            </span>
          </div>

          <span className="font-orbitron text-xs sm:text-sm tracking-[0.3em] text-neutral-400 font-semibold uppercase">
            {carData.powertrain.eyebrow}
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-extrabold text-white tracking-tight mt-1 mb-2">
            {carData.powertrain.title}
          </h2>

          {/* Power output badge */}
          <div className="flex items-baseline gap-3 my-3">
            <span className="text-5xl sm:text-6xl font-orbitron font-black text-lamborghini-yellow text-glow-yellow">
              {carData.powertrain.power}
            </span>
            <span className="font-orbitron text-sm tracking-[0.25em] text-neutral-400 font-bold">
              COMBINED OUTPUT
            </span>
          </div>

          <p className="font-rajdhani text-base sm:text-lg text-neutral-300 font-normal leading-relaxed mb-6">
            Powered by a legendary <strong className="text-white">{carData.powertrain.engine}</strong> paired with {carData.powertrain.hybridTech}. Accelerates from {carData.powertrain.acceleration}.
          </p>

          {/* Telemetry specs grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#202020]">
            {carData.powertrain.specs.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#141414]/90 p-2.5 border border-[#202020] hover:border-lamborghini-yellow/40 transition-colors"
              >
                <div className="text-[10px] font-orbitron tracking-[0.2em] text-[#808080]">
                  {item.label}
                </div>
                <div className="text-xs sm:text-sm font-orbitron font-semibold text-white tracking-wider mt-0.5">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
