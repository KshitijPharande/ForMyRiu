"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";

interface LyricLine {
  time: number;
  text: string;
  isLarge?: boolean;
  isSignature?: boolean;
}

const lyrics: LyricLine[] = [
  { time: 0, text: "सारी दुनिया से जीतके मैं आया हूँ इधर" },
  { time: 5, text: "तेरे आगे ही मैं हारा, किया तूने क्या असर?" },
  { time: 10, text: "मैं दिल का राज़ कहता हूँ" },
  { time: 12, text: "कि जब-जब साँसें लेता हूँ तेरा ही नाम लेता हूँ" },
  { time: 16, text: "ये तूने क्या किया", isLarge: true },
  { time: 21, text: "I love you My Riu 💕", isSignature: true },
];

export default function CassettePlayer({ src, label, disabled = false }: { src: string; label: string; disabled?: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(playerRef, { amount: 0.5 });

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasAutoPlayed, setHasAutoPlayed] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [currentLyric, setCurrentLyric] = useState<LyricLine | null>(null);

  // Sync Lyrics
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      const time = audio.currentTime;
      const activeLyric = lyrics.slice().reverse().find((l) => time >= l.time) ?? null;
      setCurrentLyric((prev) => (prev?.time === activeLyric?.time ? prev : activeLyric));
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    return () => audio.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  // Track if user has interacted with the page (required by browsers for autoplay)
  useEffect(() => {
    const handleInteraction = () => setHasInteracted(true);
    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("scroll", handleInteraction, { once: true });
    window.addEventListener("touchstart", handleInteraction, { once: true });
    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  // Handle Smart Autoplay
  useEffect(() => {
    if (disabled) return;
    if (isInView && hasInteracted && !hasAutoPlayed && !isManuallyPaused) {
      if (audioRef.current) {
        audioRef.current.volume = 0.8;
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setHasAutoPlayed(true);
        }).catch(() => {
          // Browser blocked it, that's okay.
        });
      }
    }
  }, [disabled, isInView, hasInteracted, hasAutoPlayed, isManuallyPaused]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsManuallyPaused(true); // User specifically wants it off, so never auto-play again
    } else {
      audioRef.current.play();
      setIsManuallyPaused(false);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div ref={playerRef} className="w-full max-w-xl mx-auto mb-20 mt-8 flex flex-col items-center">
      <audio ref={audioRef} src={src} loop />

      {/* Cassette and Button Wrapper */}
      <div className="relative w-80 max-w-full">
        {/* Elegant Glassmorphism Cassette Body - VERY PINK */}
        <div className="bg-[#ff9eb5]/60 backdrop-blur-xl rounded-3xl p-6 shadow-[0_15px_30px_rgba(255,158,181,0.4)] border border-white/60 relative overflow-hidden transition-all duration-500 hover:bg-[#ff9eb5]/70 group">

          {/* Delicate Pink Bow */}
          <div className="absolute -top-1 -right-2 pointer-events-none z-20 transform rotate-[15deg] drop-shadow-sm opacity-90 transition-transform group-hover:rotate-[20deg] duration-500">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C9 6 3 8 3 12C3 16 9 18 12 12ZM12 12C15 6 21 8 21 12C21 16 15 18 12 12Z" fill="#FDF6F6" stroke="#D9A3A7" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="2" fill="#D9A3A7" />
            </svg>
          </div>

          {/* Elegant Label */}
          <div className="text-center mb-6 px-4">
            <span className="font-dancing text-2xl text-[#D9A3A7] block tracking-wide">{label}</span>
            <div className="w-12 h-[1px] bg-[#D9A3A7]/40 mx-auto mt-2" />
          </div>

          {/* Minimalist Spool Window */}
          <div className="bg-black/5 rounded-2xl flex items-center justify-between px-8 py-4 shadow-inner border border-white/30 relative">

            {/* Left Spool */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D9A3A7]/30 bg-white/40 shadow-sm"
            >
              <div className="w-4 h-4 rounded-full bg-white/80 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D9A3A7]/50" />
              </div>
              {/* Spool spokes for spin effect */}
              <div className="absolute w-[2px] h-12 bg-white/50" />
              <div className="absolute w-12 h-[2px] bg-white/50" />
            </motion.div>

            {/* Minimalist Tape Line */}
            <div className="absolute top-1/2 left-16 right-16 h-[1px] bg-charcoal/20 -translate-y-1/2" />

            {/* Right Spool */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D9A3A7]/30 bg-white/40 shadow-sm"
            >
              <div className="w-4 h-4 rounded-full bg-white/80 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D9A3A7]/50" />
              </div>
              {/* Spool spokes for spin effect */}
              <div className="absolute w-[2px] h-12 bg-white/50" />
              <div className="absolute w-12 h-[2px] bg-white/50" />
            </motion.div>
          </div>

          {/* Elegant Bottom Detail */}
          <div className="mt-6 flex justify-center items-center gap-16 px-4">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 shadow-sm" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 shadow-sm" />
          </div>
        </div>

        {/* Floating Play Button */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={togglePlay}
            className="bg-white hover:bg-[#FDF6F6] text-[#D9A3A7] w-16 h-16 rounded-full flex items-center justify-center shadow-xl border border-white/50 hover:scale-105 transition-all duration-300"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
        </div>
      </div>

      {/* Elegant Lyrics Display */}
      <div className="min-h-[8rem] mt-16 w-full flex items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          {currentLyric && (
            <motion.p
              key={currentLyric.time}
              initial={{ opacity: 0, y: 12, scale: currentLyric.isLarge ? 0.85 : 1, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={
                currentLyric.isLarge
                  ? "text-4xl md:text-6xl font-bold text-[#D81B60] drop-shadow-md leading-snug"
                  : currentLyric.isSignature
                    ? "font-dancing text-4xl md:text-5xl text-[#D81B60] drop-shadow-sm"
                    : "text-2xl md:text-3xl font-medium text-[#D81B60] drop-shadow-sm leading-relaxed"
              }
            >
              {currentLyric.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
