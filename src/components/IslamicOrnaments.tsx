"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface IslamicArchProps {
  variant?: "ivory" | "emerald";
  animateReveal?: boolean;
  className?: string;
}

/**
 * Luxurious Mughal / Pakistani Scalloped Islamic Arch with animated golden stroke reveal
 * and intricate spandrel geometric filigree.
 */
export function IslamicArch({
  variant = "ivory",
  animateReveal = true,
  className = "",
}: IslamicArchProps) {
  const shouldReduceMotion = useReducedMotion();
  const isEmerald = variant === "emerald";

  return (
    <div className={`absolute inset-0 pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 450 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="archGoldPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C2" />
            <stop offset="28%" stopColor="#DFBA73" />
            <stop offset="55%" stopColor="#B88628" />
            <stop offset="80%" stopColor="#F5DC9B" />
            <stop offset="100%" stopColor="#A67820" />
          </linearGradient>

          <linearGradient id="archGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DFBA73" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#C59A45" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#B88628" stopOpacity="0.65" />
          </linearGradient>

          <radialGradient id="archGlow" cx="50%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#F5E2B3" stopOpacity={isEmerald ? "0.22" : "0.45"} />
            <stop offset="60%" stopColor="#DFBA73" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#DFBA73" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Ambient Arch Halo */}
        <ellipse cx="225" cy="290" rx="185" ry="260" fill="url(#archGlow)" />

        {/* Outer Rectangular Royal Border */}
        <motion.rect
          x="16"
          y="16"
          width="418"
          height="768"
          rx="14"
          stroke="url(#archGoldSoft)"
          strokeWidth="1.2"
          initial={animateReveal && !shouldReduceMotion ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />

        {/* Second Fine Double Inset Border */}
        <motion.rect
          x="24"
          y="24"
          width="402"
          height="752"
          rx="10"
          stroke="url(#archGoldPrimary)"
          strokeWidth="0.7"
          strokeOpacity="0.55"
          initial={animateReveal && !shouldReduceMotion ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
        />

        {/* Main Scalloped Mughal Ogee Islamic Arch */}
        <motion.path
          d="M 46 748 
             L 46 250 
             C 46 215, 62 195, 72 178
             C 78 158, 95 142, 112 132
             C 122 112, 145 98, 165 92
             C 180 74, 204 64, 225 46
             C 246 64, 270 74, 285 92
             C 305 98, 328 112, 338 132
             C 355 142, 372 158, 378 178
             C 388 195, 404 215, 404 250
             L 404 748
             C 384 748, 368 756, 355 756
             L 95 756
             C 82 756, 66 748, 46 748 Z"
          stroke="url(#archGoldPrimary)"
          strokeWidth="2.1"
          fill={isEmerald ? "rgba(10, 44, 32, 0.32)" : "rgba(255, 252, 245, 0.38)"}
          initial={animateReveal && !shouldReduceMotion ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Inner Delicate Echo Arch */}
        <motion.path
          d="M 58 738
             L 58 254
             C 58 223, 72 204, 82 188
             C 88 168, 104 154, 120 144
             C 130 126, 151 112, 170 106
             C 185 88, 206 78, 225 62
             C 244 78, 265 88, 280 106
             C 299 112, 320 126, 330 144
             C 346 154, 362 168, 368 188
             C 378 204, 392 223, 392 254
             L 392 738 Z"
          stroke="url(#archGoldPrimary)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeDasharray="3 3"
          initial={animateReveal && !shouldReduceMotion ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 2.4, delay: 0.25, ease: "easeOut" }}
        />

        {/* Top Crown Finial (Kalash / Dome Apex) */}
        <motion.g
          initial={animateReveal && !shouldReduceMotion ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <path
            d="M 225 26 L 229 36 L 225 46 L 221 36 Z"
            fill="url(#archGoldPrimary)"
          />
          <circle cx="225" cy="23" r="2.2" fill="url(#archGoldPrimary)" />
          <path
            d="M 205 46 Q 225 36 245 46"
            stroke="url(#archGoldPrimary)"
            strokeWidth="1"
            fill="none"
            opacity="0.7"
          />
        </motion.g>

        {/* Hanging Islamic Lantern / Finial Motifs */}
        <motion.g
          initial={animateReveal && !shouldReduceMotion ? { opacity: 0, y: -6 } : false}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 1.2, delay: 1.1 }}
        >
          {/* Left Delicate Pendant */}
          <line x1="120" y1="144" x2="120" y2="176" stroke="url(#archGoldPrimary)" strokeWidth="0.8" />
          <path d="M 120 176 L 125 184 L 120 192 L 115 184 Z" fill="url(#archGoldPrimary)" opacity="0.8" />
          <circle cx="120" cy="196" r="1.5" fill="url(#archGoldPrimary)" />

          {/* Right Delicate Pendant */}
          <line x1="330" y1="144" x2="330" y2="176" stroke="url(#archGoldPrimary)" strokeWidth="0.8" />
          <path d="M 330 176 L 335 184 L 330 192 L 325 184 Z" fill="url(#archGoldPrimary)" opacity="0.8" />
          <circle cx="330" cy="196" r="1.5" fill="url(#archGoldPrimary)" />
        </motion.g>

        {/* Bottom Center Star Medallion */}
        <motion.g
          transform="translate(225, 756)"
          initial={animateReveal && !shouldReduceMotion ? { scale: 0, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.0 }}
        >
          <path
            d="M 0 -10 L 3 -3 L 10 0 L 3 3 L 0 10 L -3 3 L -10 0 L -3 -3 Z"
            fill="url(#archGoldPrimary)"
          />
          <circle cx="0" cy="0" r="2.2" fill={isEmerald ? "#0D3526" : "#FAF7F2"} />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Subtle Islamic 8-Pointed Geometric Star Pattern (Girih Lattice)
 */
export function IslamicGeometricPattern({
  variant = "ivory",
  className = "",
}: {
  variant?: "ivory" | "emerald";
  className?: string;
}) {
  const strokeColor = variant === "emerald" ? "#DFBA73" : "#B88628";
  const opacity = variant === "emerald" ? 0.08 : 0.075;

  return (
    <div className={`absolute inset-0 pointer-events-none select-none ${className}`} style={{ opacity }}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`girih-${variant}`} width="72" height="72" patternUnits="userSpaceOnUse">
            {/* 8-pointed Islamic Star */}
            <path
              d="M36 6 L43 22 L60 15 L52 32 L68 36 L52 40 L60 57 L43 50 L36 66 L29 50 L12 57 L20 40 L4 36 L20 32 L12 15 L29 22 Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.8"
            />
            <circle cx="36" cy="36" r="7" fill="none" stroke={strokeColor} strokeWidth="0.7" />
            <path
              d="M0 0 L12 15 M72 0 L60 15 M0 72 L12 57 M72 72 L60 57"
              stroke={strokeColor}
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#girih-${variant})`} />
      </svg>
    </div>
  );
}

/**
 * Slow, Graceful Corner Floral Ornaments in Gold, Ivory & Emerald Sage
 */
export function RoyalCornerFloral({
  position,
  delay = 0,
  variant = "ivory",
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  delay?: number;
  variant?: "ivory" | "emerald";
}) {
  const shouldReduceMotion = useReducedMotion();

  const positionClasses = {
    "top-left": "top-0 left-0 origin-top-left",
    "top-right": "top-0 right-0 origin-top-right -scale-x-100",
    "bottom-left": "bottom-0 left-0 origin-bottom-left -scale-y-100",
    "bottom-right": "bottom-0 right-0 origin-bottom-right -scale-x-100 -scale-y-100",
  };

  const isEmerald = variant === "emerald";

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, scale: 0.84 }}
      animate={{
        opacity: 0.95,
        scale: 1,
        y: shouldReduceMotion ? 0 : [0, -3, 0],
      }}
      transition={{
        opacity: { duration: 1.4, delay, ease: "easeOut" },
        scale: { duration: 1.4, delay, ease: "easeOut" },
        y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`absolute w-36 h-36 sm:w-44 sm:h-44 pointer-events-none select-none z-20 ${positionClasses[position]}`}
    >
      <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id={`cornerGold-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF1C4" />
            <stop offset="45%" stopColor="#D4A94E" />
            <stop offset="100%" stopColor="#9C711E" />
          </linearGradient>
          <linearGradient id={`emeraldLeaf-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isEmerald ? "#2A6B52" : "#3E7A61"} />
            <stop offset="100%" stopColor={isEmerald ? "#134230" : "#1D4D39"} />
          </linearGradient>
          <linearGradient id={`ivoryPetal-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EADBC2" />
          </linearGradient>
        </defs>

        {/* Sweeping Golden Botanical Vines */}
        <path
          d="M 8 8 C 48 24, 96 34, 152 18"
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 8 8 C 24 48, 34 96, 18 152"
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 28 28 Q 76 62 124 48"
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.9"
          strokeDasharray="2 3"
          opacity="0.8"
        />
        <path
          d="M 28 28 Q 62 76 48 124"
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.9"
          strokeDasharray="2 3"
          opacity="0.8"
        />

        {/* Emerald Leaves with Gold Veins */}
        <path
          d="M 62 24 C 82 10, 104 16, 98 34 C 92 48, 72 40, 62 24 Z"
          fill={`url(#emeraldLeaf-${position})`}
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.8"
          opacity="0.9"
        />
        <path
          d="M 110 24 C 130 12, 150 20, 142 34 C 135 44, 118 36, 110 24 Z"
          fill={`url(#emeraldLeaf-${position})`}
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.8"
          opacity="0.85"
        />
        <path
          d="M 24 62 C 10 82, 16 104, 34 98 C 48 92, 40 72, 24 62 Z"
          fill={`url(#emeraldLeaf-${position})`}
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.8"
          opacity="0.9"
        />
        <path
          d="M 24 110 C 12 130, 20 150, 34 142 C 44 135, 36 118, 24 110 Z"
          fill={`url(#emeraldLeaf-${position})`}
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="0.8"
          opacity="0.85"
        />

        {/* Golden Buds & Berries */}
        <circle cx="156" cy="18" r="2.6" fill={`url(#cornerGold-${position})`} />
        <circle cx="126" cy="48" r="2.2" fill={`url(#cornerGold-${position})`} />
        <circle cx="18" cy="156" r="2.6" fill={`url(#cornerGold-${position})`} />
        <circle cx="48" cy="126" r="2.2" fill={`url(#cornerGold-${position})`} />

        {/* Corner Royal Rose / Lotus Blossom */}
        <g transform="translate(14, 14)">
          <path
            d="M 32 4 C 48 2, 60 16, 54 32 C 48 48, 28 52, 16 42 C 4 32, 10 8, 32 4 Z"
            fill={`url(#ivoryPetal-${position})`}
            stroke={`url(#cornerGold-${position})`}
            strokeWidth="1"
          />
          <path
            d="M 22 14 C 36 8, 48 18, 46 32 C 44 44, 28 48, 18 38 C 10 30, 12 18, 22 14 Z"
            fill={`url(#ivoryPetal-${position})`}
            stroke={`url(#cornerGold-${position})`}
            strokeWidth="0.9"
          />
          <path
            d="M 28 20 C 36 18, 42 24, 40 32 C 38 38, 28 40, 23 34 C 19 29, 21 22, 28 20 Z"
            fill="#F6E5BE"
            stroke={`url(#cornerGold-${position})`}
            strokeWidth="0.8"
          />
          <circle cx="30" cy="29" r="3" fill={`url(#cornerGold-${position})`} />
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * Delicate Islamic Arabesque Gold Divider
 */
export function OrnamentalGoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`}>
      <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#C59A45]/75 to-[#DFBA73]" />
      <svg className="w-5 h-5 text-[#C59A45]" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <circle cx="12" cy="12" r="2" fill="#FFFDF7" />
      </svg>
      <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#C59A45]/75 to-[#DFBA73]" />
    </div>
  );
}

/**
 * Standing Nikkah Bride & Groom Watercolor Arch Illustration blended seamlessly onto Ivory
 */
export function NikkahCoupleIllustration({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.0, delay: 0.25, ease: "easeOut" }}
      className={`relative flex items-center justify-center select-none pointer-events-none w-full max-w-[290px] mx-auto ${className}`}
    >
      <img
        src="/images/nikkah-couple-arch.jpg"
        alt="Nikkah Bride and Groom standing under a floral arch"
        className="w-full h-auto object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_65%,transparent_98%)]"
      />
    </motion.div>
  );
}
