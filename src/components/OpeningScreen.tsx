"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Envelope from "./Envelope";
import {
  IslamicArch,
  IslamicGeometricPattern,
  RoyalCornerFloral,
  OrnamentalGoldDivider,
} from "./IslamicOrnaments";
import GoldenParticles from "./GoldenParticles";

interface OpeningScreenProps {
  isOpening: boolean;
  onOpen: () => void;
}

export default function OpeningScreen({ isOpening, onOpen }: OpeningScreenProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      key="screen-opening"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 1.03,
        transition: {
          duration: shouldReduceMotion ? 0.35 : 0.75,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#FAF7F2] px-2 sm:px-4 py-3 sm:py-6 overflow-hidden select-none"
    >
      {/* Warm Ivory & Champagne Outer Glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.92)_0%,rgba(247,241,229,0.95)_58%,#ECE2CF_100%)]" />

      {/* Centered Royal Arch Card (Responsive Mobile-First, Framed on Desktop) */}
      <div className="relative w-full max-w-[460px] min-h-[94dvh] sm:min-h-[88vh] flex flex-col items-center justify-between px-7 sm:px-11 py-12 sm:py-14 rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#FAF6EE] shadow-[0_26px_80px_rgba(155,120,55,0.2),0_0_0_1px_rgba(197,154,69,0.34)]">
        {/* Ivory Damask Paper Texture */}
        <div
          className="absolute inset-0 opacity-28 pointer-events-none"
          style={{
            backgroundImage: "url('/images/damask_texture.jpg')",
            backgroundSize: "240px 240px",
          }}
        />

        {/* Soft Center Radial Light */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.88)_0%,rgba(250,245,235,0.86)_60%,rgba(235,223,200,0.95)_100%)]" />

        {/* Subtle Islamic Geometric Lattice */}
        <IslamicGeometricPattern variant="ivory" />

        {/* Floating Golden Particles */}
        <GoldenParticles density={28} variant="ivory" />

        {/* Golden Floral Arch & Corner Ornaments */}
        <IslamicArch variant="ivory" animateReveal />
        <RoyalCornerFloral position="top-left" delay={0.12} variant="ivory" />
        <RoyalCornerFloral position="top-right" delay={0.22} variant="ivory" />
        <RoyalCornerFloral position="bottom-left" delay={0.32} variant="ivory" />
        <RoyalCornerFloral position="bottom-right" delay={0.42} variant="ivory" />

        {/* ================= TOP: BISMILLAH & TRANSLATION ================= */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative z-30 flex flex-col items-center text-center pt-4 sm:pt-5 gap-2.5 w-full"
        >
          <p
            dir="rtl"
            className="font-arabic-luxury text-3xl sm:text-[2.15rem] text-[#9E6B10] leading-relaxed tracking-normal"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <OrnamentalGoldDivider className="my-0.5 opacity-85" />

          <p className="font-cinzel-luxury text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#4B3A29] leading-[1.9]">
            IN THE NAME OF ALLAH,
            <br />
            THE MOST MERCIFUL
          </p>
        </motion.div>

        {/* ================= CENTER: ROYAL GOLDEN ENVELOPE WITH GLOW ================= */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 flex items-center justify-center w-full my-2 scale-[0.86] sm:scale-[0.82]"
        >
          {/* Soft Breathing Golden Halo Around Envelope */}
          <motion.div
            animate={
              shouldReduceMotion
                ? { opacity: 0.45 }
                : { opacity: [0.3, 0.62, 0.3], scale: [0.95, 1.07, 0.95] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute w-[320px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(223,186,115,0.42)_0%,rgba(245,226,179,0.22)_45%,transparent_75%)] blur-2xl"
          />

          <Envelope isOpening={isOpening} onOpen={onOpen} />
        </motion.div>

        {/* ================= BOTTOM: ANIMATED ARROW & OPEN BUTTON ================= */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.45, ease: "easeOut" }}
          className="relative z-30 flex flex-col items-center gap-3 pb-2 sm:pb-3 w-full"
        >
          {/* Subtle Animated Arrow Pointing to Button */}
          <motion.div
            animate={
              shouldReduceMotion || isOpening
                ? { y: 0, opacity: isOpening ? 0 : 0.8 }
                : { y: [0, 6, 0], opacity: [0.55, 1, 0.55] }
            }
            transition={{ duration: 1.9, repeat: isOpening ? 0 : Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="text-[#9E6B10]"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>

          {/* Champagne-Gold CTA Button */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#DFBA73] via-[#F5E2B3] to-[#C59A45] opacity-45 blur-md group-hover:opacity-75 transition-opacity duration-500" />
            <button
              type="button"
              id="open-invitation-btn"
              onClick={onOpen}
              disabled={isOpening}
              className="gold-shimmer-btn relative inline-flex items-center justify-center px-7 sm:px-9 py-3.5 rounded-full bg-gradient-to-r from-[#E4C278] via-[#C99B3C] to-[#AE8022] text-[#23190E] font-cinzel-luxury text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase shadow-[0_10px_26px_rgba(176,131,40,0.3)] hover:shadow-[0_14px_34px_rgba(176,131,40,0.45)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer disabled:opacity-80 disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E6B10]"
            >
              {isOpening ? "OPENING..." : "OPEN YOUR INVITATION"}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
