"use client";

import React, { useRef } from "react";
import { useScroll, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { LamborghiniScrollCanvas } from "@/components/LamborghiniScrollCanvas";
import { LamborghiniExperience } from "@/components/LamborghiniExperience";
import { carData, SpecItem, FeatureBlock } from "@/data/carData";

// --- Section 1: SpecsGrid ---
const SpecsGridSection: React.FC = () => {
  return (
    <section id="specifications" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header telemetry info */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-lamborghini-yellow" />
          <span className="font-orbitron text-xs sm:text-sm tracking-[0.35em] text-lamborghini-yellow font-bold uppercase">
            TECHNICAL SPECIFICATIONS
          </span>
          <span className="w-8 h-[2px] bg-lamborghini-yellow" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-orbitron font-extrabold text-white tracking-tight uppercase">
          ENGINEERED FOR THE LIMIT
        </h2>
        <p className="font-rajdhani text-lg sm:text-xl text-neutral-400 max-w-2xl mt-4">
          Unrivaled performance metrics forged through aerospace-grade monofuselage architecture and high-output hybrid integration.
        </p>
      </div>

      {/* Grid of Spec Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {carData.specsGrid.map((spec: SpecItem, idx: number) => (
          <motion.div
            key={spec.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className={`relative p-8 bg-[#141414]/90 border transition-all duration-300 group hover:-translate-y-1 ${
              spec.highlight
                ? "border-[#252525] hover:border-lamborghini-yellow/80 hover:box-glow-yellow-sm"
                : "border-[#1F1F1F] hover:border-neutral-500"
            }`}
          >
            {/* Tech Corner Accent */}
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-lamborghini-yellow/40 group-hover:border-lamborghini-yellow transition-colors" />

            <div className="text-[11px] font-orbitron tracking-[0.25em] text-[#808080] uppercase mb-4">
              {spec.label}
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl sm:text-5xl font-orbitron font-black text-white group-hover:text-lamborghini-yellow transition-colors">
                {spec.value}
              </span>
              {spec.unit && (
                <span className="font-orbitron text-xs font-semibold text-neutral-400 tracking-wider">
                  {spec.unit}
                </span>
              )}
            </div>

            <p className="font-rajdhani text-base text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed">
              {spec.description}
            </p>

            {/* Bottom mini indicator */}
            <div className="mt-6 pt-4 border-t border-[#202020] flex items-center justify-between text-[10px] font-orbitron tracking-widest text-neutral-500">
              <span>METRIC // 0{idx + 1}</span>
              <span className="text-lamborghini-yellow opacity-0 group-hover:opacity-100 transition-opacity">
                VERIFIED
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// --- Section 2: Features ---
const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative py-24 sm:py-32 bg-[#0B0B0B] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-24 sm:gap-32">
          {carData.features.map((feature: FeatureBlock, idx: number) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center gap-12 lg:gap-20`}
              >
                {/* Text Content */}
                <div className="flex-1">
                  <div className="font-orbitron text-xs sm:text-sm tracking-[0.35em] text-lamborghini-yellow font-bold mb-3">
                    {feature.tag}
                  </div>
                  <h3 className="text-3xl sm:text-5xl font-orbitron font-extrabold text-white tracking-tight mb-2 uppercase">
                    {feature.title}
                  </h3>
                  <div className="text-sm font-orbitron text-neutral-400 tracking-[0.2em] uppercase mb-6">
                    {feature.subtitle}
                  </div>
                  <p className="font-rajdhani text-lg sm:text-xl text-neutral-300 leading-relaxed mb-8">
                    {feature.description}
                  </p>

                  {/* Feature Stats Grid */}
                  <div className="grid grid-cols-3 gap-4 p-4 bg-[#141414] border border-[#222222]">
                    {feature.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="text-left">
                        <div className="text-[10px] sm:text-xs font-orbitron tracking-wider text-neutral-400 mb-1">
                          {stat.label}
                        </div>
                        <div className="text-sm sm:text-base font-orbitron font-bold text-white group-hover:text-lamborghini-yellow">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Technical Panel Card */}
                <div className="flex-1 w-full">
                  <div className="relative aspect-video sm:aspect-[16/10] bg-[#141414] border border-[#262626] p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-2xl group hover:border-lamborghini-yellow/50 transition-colors">
                    <div className="absolute inset-0 bg-carbon-pattern opacity-40 pointer-events-none" />
                    
                    {/* Corner Reticles */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-lamborghini-yellow" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-lamborghini-yellow" />

                    <div className="relative z-10 flex items-center justify-between text-xs font-orbitron tracking-widest text-neutral-400">
                      <span>AUTOMOBILI LAMBORGHINI LABS</span>
                      <span className="text-lamborghini-yellow font-bold">ACTIVE CAD</span>
                    </div>

                    <div className="relative z-10 my-auto text-center py-8">
                      <div className="text-6xl sm:text-7xl font-orbitron font-black text-white/10 tracking-widest uppercase select-none">
                        REVUELTO
                      </div>
                      <div className="text-xs font-orbitron tracking-[0.4em] text-lamborghini-yellow mt-2">
                        {feature.title} ARCHITECTURE
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between text-[11px] font-orbitron text-neutral-400 border-t border-[#222222] pt-4">
                      <span>REVUELTO HPEV</span>
                      <span>SANT&apos;AGATA BOLOGNESE</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- Section 3: Inquire Call-to-Action ---
const InquireSection: React.FC = () => {
  return (
    <section id="inquire" className="relative py-20 bg-[#101010] border-t border-[#202020] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <span className="font-orbitron text-xs sm:text-sm tracking-[0.4em] text-lamborghini-yellow font-bold uppercase mb-4">
          EXCLUSIVE COMMISSIONS
        </span>
        <h2 className="text-3xl sm:text-5xl font-orbitron font-extrabold text-white tracking-tight uppercase mb-6">
          COMMISSION YOUR REVUELTO
        </h2>
        <p className="font-rajdhani text-lg sm:text-xl text-neutral-300 max-w-2xl mb-10 leading-relaxed">
          Connect with an authorized Lamborghini dealer specialist for tailor-made Ad Personam customization, allocation inquiries, and private viewing arrangements.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for your inquiry. A Lamborghini VIP concierge will contact you shortly.");
          }}
          className="w-full max-w-xl flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            required
            placeholder="ENTER YOUR EMAIL ADDRESS"
            className="flex-1 bg-[#181818] border border-[#303030] focus:border-lamborghini-yellow text-white font-orbitron text-xs tracking-wider px-4 py-3.5 outline-none placeholder:text-neutral-500"
          />
          <button
            type="submit"
            className="px-8 py-3.5 font-orbitron text-xs tracking-[0.25em] font-bold text-black bg-lamborghini-yellow hover:bg-bright-yellow transition-all duration-300 box-glow-yellow"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </section>
  );
};

// --- Section 4: Footer ---
const FooterSection: React.FC = () => {
  return (
    <footer className="relative bg-[#070707] border-t border-[#1C1C1C] text-neutral-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#181818]">
        <div>
          <span className="font-orbitron text-2xl font-black tracking-[0.3em] text-white">
            {carData.footer.wordmark}
          </span>
          <p className="font-rajdhani text-sm tracking-wider text-neutral-400 mt-2">
            {carData.footer.division} — {carData.footer.location}
          </p>
          <p className="text-xs font-rajdhani text-lamborghini-yellow mt-1 tracking-widest">
            {carData.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-8">
          {carData.footer.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-orbitron text-xs tracking-[0.25em] text-neutral-400 hover:text-lamborghini-yellow transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-rajdhani tracking-wider text-neutral-500">
        <p>{carData.footer.legal}</p>
        <p>REVUELTO // SCROLLYTELLING PRODUCTION SHOWCASE</p>
      </div>
    </footer>
  );
};

// --- Master Orchestrator Page ---
export default function Home() {
  // Master container ref for the 600vh scroll sequence
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Single Master scrollYProgress motion value attached to the 600vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-lamborghini-black min-h-screen text-white relative selection:bg-lamborghini-yellow selection:text-black">
      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Dumb Canvas component with z-index 0 */}
          <div className="absolute inset-0 z-0">
            <LamborghiniScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={240}
              imageFolderPath="/images/lamborghini-sequence"
            />
          </div>

          {/* Dumb HUD Experience component with z-index 10 */}
          <LamborghiniExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-lamborghini-black">
        <SpecsGridSection />
        <FeaturesSection />
        <InquireSection />
        <FooterSection />
      </div>
    </main>
  );
}
