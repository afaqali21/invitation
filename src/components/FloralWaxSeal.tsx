"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FloralWaxSealProps {
  onClick?: () => void;
  isOpening?: boolean;
  size?: number;
}

/**
 * Delicate Antique-Gold Floral Wax Seal with an embossed Islamic rosette/lotus motif.
 */
export default function FloralWaxSeal({
  onClick,
  isOpening = false,
  size = 78,
}: FloralWaxSealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={isOpening}
      aria-label="Open your Nikkah invitation"
      whileHover={shouldReduceMotion || isOpening ? {} : { scale: 1.07 }}
      whileTap={shouldReduceMotion || isOpening ? {} : { scale: 0.94 }}
      animate={
        isOpening
          ? {
              scale: shouldReduceMotion ? 1 : 0.72,
              opacity: 0,
              y: shouldReduceMotion ? 0 : -14,
            }
          : shouldReduceMotion
            ? { opacity: 1 }
            : {
                scale: [1, 1.03, 1],
              }
      }
      transition={
        isOpening
          ? { duration: shouldReduceMotion ? 0.25 : 0.5, ease: "easeInOut" }
          : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
      }
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59A45]"
    >
      {/* Subtle golden glow beneath seal */}
      <span className="absolute -inset-2 rounded-full bg-[#DFBA73]/30 blur-lg pointer-events-none" />

      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-[0_6px_14px_rgba(120,84,20,0.38)]"
      >
        <defs>
          <radialGradient id="waxGoldOuter" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#F8E7B9" />
            <stop offset="38%" stopColor="#D8AF58" />
            <stop offset="76%" stopColor="#B08126" />
            <stop offset="100%" stopColor="#8A6114" />
          </radialGradient>
          <radialGradient id="waxGoldInner" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#EDD292" />
            <stop offset="55%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#9A6E1B" />
          </radialGradient>
        </defs>

        {/* Organic scalloped wax edge */}
        <path
          d="M50 4 C58 4 64 9 71 11 C79 13 86 19 88 28 C90 36 95 42 95 50 C95 58 90 65 88 72 C85 80 79 86 71 89 C63 91 58 96 50 96 C42 96 36 91 29 89 C21 86 14 80 12 72 C10 64 5 58 5 50 C5 42 10 35 12 28 C15 20 21 14 29 11 C37 9 42 4 50 4 Z"
          fill="url(#waxGoldOuter)"
          stroke="#F7E4B2"
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />

        {/* Pressed inner seal ring */}
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="url(#waxGoldInner)"
          stroke="#805810"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          stroke="#FFF3CE"
          strokeWidth="0.7"
          strokeOpacity="0.65"
          strokeDasharray="2 2"
        />

        {/* Delicate 8-Petal Floral Rosette Emblem */}
        <g transform="translate(50 50)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path
              key={angle}
              d="M0 0 C5 -7 5 -16 0 -22 C-5 -16 -5 -7 0 0 Z"
              fill="#FFF4D0"
              fillOpacity="0.88"
              stroke="#8A6114"
              strokeWidth="0.65"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill="#B5862A" stroke="#FFF4D0" strokeWidth="1" />
          <circle cx="0" cy="0" r="1.8" fill="#FFF7DF" />
        </g>
      </svg>
    </motion.button>
  );
}
