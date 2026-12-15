"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import OpeningScreen from "@/components/OpeningScreen";
import NikkahVideoStage from "@/components/NikkahVideoStage";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleRequestMusicPlay = useCallback(() => {
    setShouldPlayMusic(true);
  }, []);

  const handleOpenInvitation = useCallback(() => {
    if (isOpening || hasOpened) return;
    setIsOpening(true);
    setShouldPlayMusic(true);

    openTimerRef.current = window.setTimeout(() => {
      setHasOpened(true);
      setIsOpening(false);
    }, 1350);
  }, [isOpening, hasOpened]);

  return (
    <main className="relative min-h-screen bg-[#FAF7F2] text-[#2C241E] overflow-x-hidden">
      <MusicPlayer
        triggerPlay={shouldPlayMusic}
        onPlayingChange={setIsMusicPlaying}
      />

      <AnimatePresence mode="wait">
        {!hasOpened ? (
          <OpeningScreen
            key="opening-screen"
            isOpening={isOpening}
            onOpen={handleOpenInvitation}
          />
        ) : (
          <NikkahVideoStage
            key="nikkah-stage"
            onRequestMusicPlay={handleRequestMusicPlay}
            isMusicPlaying={isMusicPlaying}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
