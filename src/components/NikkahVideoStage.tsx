"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  ChevronUp,
  RotateCcw,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { INVITATION_CONFIG } from "@/lib/invitation";
import Countdown from "./Countdown";
import RSVPForm from "./RSVPForm";
import {
  IslamicArch,
  IslamicGeometricPattern,
  RoyalCornerFloral,
  OrnamentalGoldDivider,
  NikkahCoupleIllustration,
} from "./IslamicOrnaments";
import GoldenParticles from "./GoldenParticles";

export interface NikkahVideoStageProps {
  onRequestMusicPlay: () => void;
  isMusicPlaying: boolean;
}

const SECTION_LABELS = [
  "Bismillah",
  "Parents",
  "Afaq & Aman",
  "Saud & Wajeeha",
  "Event Details",
  "Countdown",
  "RSVP",
  "Closing",
];

function SlideUpCue({
  label = "Slide up",
  onClick,
}: {
  label?: string;
  onClick: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      className="group absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
      aria-label={label}
    >
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="w-7 h-7 rounded-full bg-[#FFFDF8]/85 border border-[#C59A45]/45 flex items-center justify-center shadow-sm group-hover:border-[#C59A45] transition-colors"
      >
        <ChevronUp className="w-4 h-4 text-[#8E671D]" />
      </motion.div>
      <span className="font-cinzel-luxury text-[9px] tracking-[0.26em] uppercase text-[#8E671D]/85 group-hover:text-[#5E481A]">
        {label}
      </span>
    </button>
  );
}

export default function NikkahVideoStage({
  onRequestMusicPlay,
  isMusicPlaying,
}: NikkahVideoStageProps) {
  const shouldReduceMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleInteraction = useCallback(() => {
    if (!isMusicPlaying) {
      onRequestMusicPlay();
    }
  }, [isMusicPlaying, onRequestMusicPlay]);

  const scrollToSection = useCallback(
    (idx: number) => {
      handleInteraction();
      const container = scrollContainerRef.current;
      if (!container) return;
      const target = container.children[idx] as HTMLElement | undefined;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [handleInteraction]
  );

  // Track which section is currently snapped into view
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const height = container.clientHeight;
      if (height === 0) return;
      const idx = Math.round(container.scrollTop / height);
      setActiveIndex(Math.max(0, Math.min(SECTION_LABELS.length - 1, idx)));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      onTouchStart={handleInteraction}
      onWheel={handleInteraction}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#FAF7F2] py-0 sm:py-6 px-0 sm:px-4 select-none overflow-hidden"
    >
      {/* Soft Ivory & Champagne Ambient Outer Glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.9)_0%,rgba(247,241,229,0.95)_55%,#EDE3D2_100%)]" />

      {/* ================= 9:16 VERTICAL PREMIUM IVORY STAGE ================= */}
      <div className="relative w-full max-w-[430px] h-[100dvh] sm:h-auto sm:aspect-[9/16] sm:max-h-[92vh] sm:rounded-[32px] overflow-hidden bg-[#FAF6EE] text-[#2B2219] shadow-[0_25px_75px_rgba(155,120,55,0.22),0_0_0_1px_rgba(197,154,69,0.35)]">
        {/* Persistent Luxury Ivory Damask Texture */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "url('/images/damask_texture.jpg')",
            backgroundSize: "240px 240px",
          }}
        />

        {/* Warm Ivory Radial Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.88)_0%,rgba(250,245,235,0.92)_62%,rgba(235,223,200,0.96)_100%)]" />

        {/* Subtle Islamic 8-Point Star Girih Pattern */}
        <IslamicGeometricPattern variant="ivory" />

        {/* 60fps Golden Dust & Twinkling Particles */}
        <GoldenParticles density={32} variant="ivory" />

        {/* Subtle Light Reflection Sweep */}
        <div className="absolute inset-0 gold-light-sweep pointer-events-none z-20" />

        {/* Luxurious Golden Islamic Arch Frame */}
        <IslamicArch variant="ivory" animateReveal />

        {/* 4 Corner Delicate Floral Ornaments */}
        <RoyalCornerFloral position="top-left" delay={0.15} variant="ivory" />
        <RoyalCornerFloral position="top-right" delay={0.25} variant="ivory" />
        <RoyalCornerFloral position="bottom-left" delay={0.35} variant="ivory" />
        <RoyalCornerFloral position="bottom-right" delay={0.45} variant="ivory" />

        {/* Right-Side Vertical Dot Indicator */}
        <div
          className="absolute right-3 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2"
          aria-label="Invitation sections"
        >
          {SECTION_LABELS.map((label, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={label}
                type="button"
                onClick={() => scrollToSection(idx)}
                title={label}
                aria-label={`Go to ${label}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? "w-2 h-5 bg-gradient-to-b from-[#DFBA73] to-[#B38728] shadow-sm"
                    : "w-1.5 h-1.5 bg-[#C59A45]/35 hover:bg-[#C59A45]/70"
                }`}
              />
            );
          })}
        </div>

        {/* ================= USER-CONTROLLED SLIDE-UP SNAP CONTAINER ================= */}
        <div
          ref={scrollContainerRef}
          className="relative z-30 w-full h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
        >
          {/* ---------- SECTION 1: OPENING BISMILLAH + NIKKAH COUPLE & WHITE FLOWERS ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-9 sm:px-11 py-12 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center gap-2.5 w-full"
            >
              <div className="px-4 py-1 rounded-full border border-[#C59A45]/45 bg-[#FFFDF8]/85 backdrop-blur-sm shadow-xs">
                <span className="font-cinzel-luxury text-[10px] tracking-[0.34em] uppercase text-[#0F3D2E] font-semibold">
                  Nikkah Invitation
                </span>
              </div>

              <p
                dir="rtl"
                className="font-arabic-luxury text-2xl sm:text-3xl text-gold-embossed leading-relaxed"
              >
                {INVITATION_CONFIG.bismillahArabic}
              </p>

              <OrnamentalGoldDivider className="my-0.5" />

              {INVITATION_CONFIG.bismillahTransliteration && (
                <h1 className="font-cinzel-luxury text-xs sm:text-sm font-bold tracking-[0.22em] text-[#0F3D2E] leading-relaxed">
                  {INVITATION_CONFIG.bismillahTransliteration}
                </h1>
              )}

              <p className="font-cormorant-luxury text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#6D563B] max-w-[265px] leading-relaxed">
                {INVITATION_CONFIG.bismillahTranslation}
              </p>

              <NikkahCoupleIllustration className="mt-1 mb-2" />
            </motion.div>

            <SlideUpCue
              label="Slide up to open"
              onClick={() => scrollToSection(1)}
            />
          </section>

          {/* ---------- SECTION 2: PARENTS' & FAMILY INVITATION ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-10 sm:px-12 py-14 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-3 w-full"
            >
              {INVITATION_CONFIG.grandfatherName && (
                <div className="flex flex-col items-center gap-0.5 mb-0.5">
                  {INVITATION_CONFIG.grandfatherBlessingLine && (
                    <span className="font-cormorant-luxury italic text-sm sm:text-base text-[#6D563B]">
                      {INVITATION_CONFIG.grandfatherBlessingLine}
                    </span>
                  )}
                  <h2 className="font-cinzel-luxury text-base sm:text-lg font-bold tracking-[0.2em] text-gold-embossed">
                    {INVITATION_CONFIG.grandfatherName}
                  </h2>
                </div>
              )}

              <p className="font-cormorant-luxury italic text-sm sm:text-base text-[#5C4934] max-w-[280px] leading-relaxed">
                {INVITATION_CONFIG.parentsBismillahLine}
              </p>

              <OrnamentalGoldDivider className="my-0.5" />

              <div className="flex flex-col items-center gap-2 my-0.5 px-4 py-3.5 rounded-2xl bg-[#FFFDF8]/75 border border-[#DFC38A]/50 shadow-[0_10px_30px_rgba(176,131,40,0.08)] w-full">
                <h3 className="font-cinzel-luxury text-sm sm:text-base font-bold tracking-[0.16em] text-[#0F3D2E]">
                  {INVITATION_CONFIG.parentsSetOne}
                </h3>

                <span className="font-script-luxury text-2xl text-[#B88628]">
                  {INVITATION_CONFIG.parentsConnector}
                </span>

                <h3 className="font-cinzel-luxury text-sm sm:text-base font-bold tracking-[0.16em] text-[#0F3D2E]">
                  {INVITATION_CONFIG.parentsSetTwo}
                </h3>
              </div>

              <OrnamentalGoldDivider className="my-0.5" />

              <p className="font-cormorant-luxury text-sm sm:text-base text-[#4B3A29] max-w-[285px] leading-relaxed">
                {INVITATION_CONFIG.parentsInviteLine}
              </p>
            </motion.div>

            <SlideUpCue
              label="Slide up"
              onClick={() => scrollToSection(2)}
            />
          </section>

          {/* ---------- SECTION 3: FIRST COUPLE (AFAQ & AMAN) ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-10 sm:px-12 py-16 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center gap-3.5 w-full"
            >
              <p
                dir="rtl"
                className="font-arabic-luxury text-2xl text-[#0F3D2E]/90"
              >
                نِكَاح مُبَارَك
              </p>

              <span className="font-cinzel-luxury text-[11px] tracking-[0.34em] uppercase text-[#8E671D] font-semibold">
                The Blessed Union Of
              </span>

              <OrnamentalGoldDivider className="my-0.5" />

              <motion.h2
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.85, delay: 0.15 }}
                className="font-cinzel-luxury text-4xl sm:text-5xl font-bold tracking-[0.18em] text-gold-embossed"
              >
                {INVITATION_CONFIG.coupleOne.groomName}
              </motion.h2>

              <span className="font-script-luxury text-4xl sm:text-5xl text-[#0F3D2E] my-0.5">
                &amp;
              </span>

              <motion.h2
                initial={shouldReduceMotion ? {} : { opacity: 0, y: -14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.85, delay: 0.3 }}
                className="font-cinzel-luxury text-4xl sm:text-5xl font-bold tracking-[0.18em] text-gold-embossed"
              >
                {INVITATION_CONFIG.coupleOne.brideName}
              </motion.h2>

              <div className="mt-3 px-4 py-1.5 rounded-full border border-[#C59A45]/40 bg-[#FFFDF8]/80">
                <span className="font-cormorant-luxury italic text-sm text-[#5C4934] tracking-wide">
                  May Allah bless their union with love &amp; barakah
                </span>
              </div>
            </motion.div>

            <SlideUpCue
              label="Slide up"
              onClick={() => scrollToSection(3)}
            />
          </section>

          {/* ---------- SECTION 4: FLORAL TRANSITION & SECOND COUPLE (SAUD & WAJEEHA) ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-10 sm:px-12 py-16 text-center">
            {/* Subtle Golden Lotus Bloom Behind Couple 2 */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0.2 } : { opacity: 0, scale: 0.5, rotate: -15 }}
              whileInView={{ opacity: 0.22, scale: 1.05, rotate: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 1.3, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <svg viewBox="0 0 200 200" className="w-60 h-60" fill="none">
                <defs>
                  <linearGradient id="lotusIvoryGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DFBA73" />
                    <stop offset="50%" stopColor="#C59A45" />
                    <stop offset="100%" stopColor="#9C711E" />
                  </linearGradient>
                </defs>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <path
                    key={deg}
                    d="M100 100 C114 64, 114 34, 100 18 C86 34, 86 64, 100 100 Z"
                    stroke="url(#lotusIvoryGold)"
                    strokeWidth="1.2"
                    fill="rgba(223,186,115,0.18)"
                    transform={`rotate(${deg} 100 100)`}
                  />
                ))}
                <circle cx="100" cy="100" r="10" fill="url(#lotusIvoryGold)" opacity="0.55" />
              </svg>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center justify-center gap-3.5 w-full"
            >
              <span className="font-cinzel-luxury text-[11px] tracking-[0.34em] uppercase text-[#8E671D] font-semibold">
                Together With The Blessed Union Of
              </span>

              <OrnamentalGoldDivider className="my-0.5" />

              <motion.h2
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.85, delay: 0.15 }}
                className="font-cinzel-luxury text-4xl sm:text-5xl font-bold tracking-[0.18em] text-gold-embossed"
              >
                {INVITATION_CONFIG.coupleTwo.groomName}
              </motion.h2>

              <span className="font-script-luxury text-4xl sm:text-5xl text-[#0F3D2E] my-0.5">
                &amp;
              </span>

              <motion.h2
                initial={shouldReduceMotion ? {} : { opacity: 0, y: -14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.85, delay: 0.3 }}
                className="font-cinzel-luxury text-4xl sm:text-5xl font-bold tracking-[0.18em] text-gold-embossed"
              >
                {INVITATION_CONFIG.coupleTwo.brideName}
              </motion.h2>

              <div className="mt-3 px-4 py-1.5 rounded-full border border-[#C59A45]/40 bg-[#FFFDF8]/80">
                <span className="font-cormorant-luxury italic text-sm text-[#5C4934] tracking-wide">
                  Two hearts united in faith, grace &amp; devotion
                </span>
              </div>
            </motion.div>

            <SlideUpCue
              label="Slide up for details"
              onClick={() => scrollToSection(4)}
            />
          </section>

          {/* ---------- SECTION 5: EVENT DETAILS ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-10 sm:px-12 py-16 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-4 w-full"
            >
              <div className="flex flex-col items-center gap-1">
                <span className="font-cinzel-luxury text-[11px] tracking-[0.35em] uppercase text-[#9E7624] font-semibold">
                  Insha&apos;Allah
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0F3D2E] tracking-wide">
                  Nikkah Ceremony Details
                </h2>
              </div>

              <OrnamentalGoldDivider className="my-0.5" />

              <div className="w-full flex flex-col gap-3.5 mt-1">
                {/* DATE */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FFFDF8]/90 border border-[#C59A45]/45 shadow-[0_8px_24px_rgba(166,120,32,0.1)] text-left">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0F3D2E] to-[#175540] border border-[#DFBA73] flex items-center justify-center shrink-0 shadow-sm">
                    <Calendar className="w-5 h-5 text-[#F5E2B3]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-cinzel-luxury text-[10px] tracking-[0.28em] uppercase text-[#8E671D] font-semibold">
                      Date
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#1D1610]">
                      {INVITATION_CONFIG.date}
                    </span>
                  </div>
                </div>

                {/* TIME */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FFFDF8]/90 border border-[#C59A45]/45 shadow-[0_8px_24px_rgba(166,120,32,0.1)] text-left">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0F3D2E] to-[#175540] border border-[#DFBA73] flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="w-5 h-5 text-[#F5E2B3]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-cinzel-luxury text-[10px] tracking-[0.28em] uppercase text-[#8E671D] font-semibold">
                      Time
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#1D1610]">
                      {INVITATION_CONFIG.time}
                    </span>
                  </div>
                </div>

                {/* VENUE */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FFFDF8]/90 border border-[#C59A45]/45 shadow-[0_8px_24px_rgba(166,120,32,0.1)] text-left">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0F3D2E] to-[#175540] border border-[#DFBA73] flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#F5E2B3]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-cinzel-luxury text-[10px] tracking-[0.28em] uppercase text-[#8E671D] font-semibold">
                      Venue
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#1D1610]">
                      {INVITATION_CONFIG.venueName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Google Maps Link */}
              <a
                href={INVITATION_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-shimmer-btn mt-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#FFFDF8] border border-[#C59A45] hover:bg-[#FAF0DC] text-[#0F3D2E] font-cinzel-luxury text-[11px] font-semibold tracking-[0.2em] uppercase shadow-[0_6px_18px_rgba(176,131,40,0.15)] transition-all duration-300"
                aria-label="Open Venue in Google Maps"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C59A45]" />
                <span>Open in Maps</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
            </motion.div>

            <SlideUpCue
              label="Slide up for countdown"
              onClick={() => scrollToSection(5)}
            />
          </section>

          {/* ---------- SECTION 6: LIVE COUNTDOWN ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-8 sm:px-10 py-16 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.45 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="w-full flex flex-col items-center justify-center"
            >
              <Countdown />
            </motion.div>

            <SlideUpCue
              label="Slide up for RSVP"
              onClick={() => scrollToSection(6)}
            />
          </section>

          {/* ---------- SECTION 7: RSVP FORM ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-6 sm:px-8 py-14 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="w-full max-h-[82%] overflow-y-auto no-scrollbar py-2"
            >
              <RSVPForm />
            </motion.div>

            <SlideUpCue
              label="Slide up"
              onClick={() => scrollToSection(7)}
            />
          </section>

          {/* ---------- SECTION 8: CLOSING DUAS ---------- */}
          <section className="relative w-full h-full snap-start snap-always flex flex-col items-center justify-center px-10 sm:px-12 py-16 text-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.95, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-5 w-full"
            >
              <div className="w-11 h-11 rounded-full bg-[#0F3D2E] border border-[#DFBA73] flex items-center justify-center shadow-[0_0_24px_rgba(223,186,115,0.45)]">
                <Sparkles className="w-5 h-5 text-[#F5E2B3]" />
              </div>

              <h2 className="font-cinzel-luxury text-sm sm:text-base font-bold tracking-[0.18em] text-[#0F3D2E] leading-relaxed max-w-[295px]">
                {INVITATION_CONFIG.closingHighlight}
              </h2>

              <OrnamentalGoldDivider />

              <p className="font-cormorant-luxury italic text-lg sm:text-xl text-[#5C4832] max-w-[280px] leading-relaxed">
                {INVITATION_CONFIG.closingSubtext}
              </p>

              <div className="mt-1 flex flex-col items-center gap-1">
                <span className="font-cinzel-luxury text-[11px] tracking-[0.26em] text-[#8E671D] font-semibold">
                  {INVITATION_CONFIG.coupleOne.groomName} &amp;{" "}
                  {INVITATION_CONFIG.coupleOne.brideName}
                </span>
                <span className="font-cinzel-luxury text-[11px] tracking-[0.26em] text-[#8E671D] font-semibold">
                  {INVITATION_CONFIG.coupleTwo.groomName} &amp;{" "}
                  {INVITATION_CONFIG.coupleTwo.brideName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection(0)}
                className="gold-shimmer-btn mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#DFBA73] via-[#C59A45] to-[#B38728] text-[#1A140E] font-cinzel-luxury text-[11px] font-semibold tracking-[0.2em] uppercase shadow-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}
