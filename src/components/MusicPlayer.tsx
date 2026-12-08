"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { INVITATION_CONFIG } from "@/lib/invitation";

interface MusicPlayerProps {
  audioSrc?: string;
  triggerPlay?: boolean;
  startTime?: number;
  endTime?: number;
  onPlayingChange?: (playing: boolean) => void;
}

export default function MusicPlayer({
  audioSrc = INVITATION_CONFIG.music.audioSrc,
  triggerPlay = false,
  startTime = INVITATION_CONFIG.music.startTime ?? 0,
  endTime = INVITATION_CONFIG.music.endTime,
  onPlayingChange,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoTriggeredRef = useRef(false);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  const playAudio = useCallback(async () => {
    if (!audioRef.current) return;
    try {
      if (
        startTime > 0 &&
        (audioRef.current.currentTime < startTime ||
          (endTime !== undefined && audioRef.current.currentTime >= endTime))
      ) {
        audioRef.current.currentTime = startTime;
      }
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [startTime, endTime]);

  const pauseAudio = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (triggerPlay && !hasAutoTriggeredRef.current && !userPausedRef.current) {
      hasAutoTriggeredRef.current = true;
      playAudio();
    }
  }, [triggerPlay, playAudio]);

  const toggleMusic = () => {
    if (isPlaying) {
      userPausedRef.current = true;
      pauseAudio();
    } else {
      userPausedRef.current = false;
      playAudio();
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && startTime > 0 && audioRef.current.currentTime < startTime) {
      audioRef.current.currentTime = startTime;
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    if (endTime !== undefined && audioRef.current.currentTime >= endTime) {
      audioRef.current.currentTime = startTime;
    }
  };

  return (
    <>
      <audio
        key={audioSrc}
        ref={audioRef}
        preload="auto"
        loop
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={audioSrc} type="audio/mpeg" />
      </audio>

      <div className="fixed top-4 left-4 z-50">
        <button
          type="button"
          onClick={toggleMusic}
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/90 backdrop-blur-md border border-[#C59A45]/45 hover:border-[#C59A45] text-[#8C6D2D] hover:text-[#5E481A] text-[11px] font-cinzel-luxury tracking-widest uppercase shadow-[0_4px_16px_rgba(184,134,40,0.16)] transition-all duration-300 cursor-pointer"
          title={isPlaying ? "Mute Instrumental Ambience" : "Play Instrumental Ambience"}
          aria-label={isPlaying ? "Mute Music" : "Play Music"}
        >
          {isPlaying ? (
            <>
              <div className="flex items-end gap-[2px] h-3.5 w-3.5 pb-[1px]">
                <span className="w-[2px] bg-[#C59A45] rounded-full animate-[musicBar_0.8s_ease-in-out_infinite] h-3" />
                <span className="w-[2px] bg-[#C59A45] rounded-full animate-[musicBar_0.8s_ease-in-out_0.2s_infinite] h-2" />
                <span className="w-[2px] bg-[#C59A45] rounded-full animate-[musicBar_0.8s_ease-in-out_0.4s_infinite] h-3.5" />
              </div>
              <Volume2 className="w-3.5 h-3.5 text-[#C59A45]" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#A37E36]/80 group-hover:text-[#A37E36]" />
              <span className="hidden sm:inline">Tap for Sound</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
