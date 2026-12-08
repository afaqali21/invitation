"use client";

import React, { useState, useCallback } from "react";
import NikkahVideoStage from "@/components/NikkahVideoStage";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleRequestMusicPlay = useCallback(() => {
    setShouldPlayMusic(true);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#FAF7F2] text-[#2C241E] overflow-x-hidden">
      <MusicPlayer
        triggerPlay={shouldPlayMusic}
        onPlayingChange={setIsMusicPlaying}
      />
      <NikkahVideoStage
        onRequestMusicPlay={handleRequestMusicPlay}
        isMusicPlaying={isMusicPlaying}
      />
    </main>
  );
}
