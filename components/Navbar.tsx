"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { openInquiryEmail } from "@/lib/contact";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "bg-[#0B0B0B]/85 backdrop-blur-md border-b border-[#202020]/80 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Lamborghini Wordmark / Shield */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-7 h-8 relative flex items-center justify-center">
            {/* Geometric Lamborghini-inspired Bull Shield Polygon */}
            <svg
              viewBox="0 0 24 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-lamborghini-yellow drop-shadow-[0_0_8px_rgba(246,201,0,0.5)] transition-transform duration-300 group-hover:scale-105"
            >
              <polygon
                points="12,1 23,6 20,24 12,27 4,24 1,6"
                fill="#141414"
                stroke="#F6C900"
                strokeWidth="1.5"
              />
              <path
                d="M7 11L12 8L17 11L12 21L7 11Z"
                fill="#F6C900"
                opacity="0.9"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron tracking-[0.28em] text-sm sm:text-base font-bold text-white group-hover:text-lamborghini-yellow transition-colors">
              LAMBORGHINI
            </span>
            <span className="font-rajdhani text-[10px] tracking-[0.35em] text-[#A0A0A0] uppercase font-semibold">
              Sant&apos;Agata Bolognese
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {[
            { label: "MODELS", href: "#models" },
            { label: "DESIGN", href: "#aerodynamics" },
            { label: "TECHNOLOGY", href: "#powertrain" },
            { label: "SPECS", href: "#specifications" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-xs tracking-[0.25em] font-orbitron font-medium text-neutral-300 hover:text-lamborghini-yellow transition-colors duration-200 py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-lamborghini-yellow transition-all duration-300 group-hover:w-full box-glow-yellow-sm" />
            </a>
          ))}
        </nav>

        {/* Right: Inquire Button & Mobile Hamburger */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => openInquiryEmail()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-orbitron tracking-[0.2em] font-semibold text-black bg-lamborghini-yellow hover:bg-bright-yellow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 box-glow-yellow-sm clip-corner cursor-pointer"
            style={{
              clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
            }}
          >
            INQUIRE
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-lamborghini-yellow focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2 text-lamborghini-yellow" : ""
                }`}
              />
              <span
                className={`w-3/4 h-0.5 bg-current transition-all duration-300 self-end ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2 text-lamborghini-yellow" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-[#202020] px-6 py-6"
          >
            <div className="flex flex-col gap-5">
              {[
                { label: "MODELS", href: "#models" },
                { label: "DESIGN", href: "#aerodynamics" },
                { label: "TECHNOLOGY", href: "#powertrain" },
                { label: "SPECS", href: "#specifications" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-orbitron text-sm tracking-[0.25em] text-neutral-200 hover:text-lamborghini-yellow"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInquiryEmail();
                }}
                className="mt-2 text-center py-2.5 font-orbitron text-xs tracking-[0.2em] font-bold text-black bg-lamborghini-yellow cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
