"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, Pause, Music2 } from "lucide-react";
import Image from "next/image";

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

export default function CassettePlayer({
  src,
  label,
  disabled = false,
}: {
  src: string;
  label: string;
  disabled?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(playerRef, { amount: 0.25 });

  const [isPlaying, setIsPlaying] = useState(false);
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

  // Play only while the cassette section is in view; pause when scrolling away
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (disabled || !isInView) {
      if (!audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (isManuallyPaused) return;

    let cancelled = false;
    let resumeOnGesture: (() => void) | null = null;

    const tryPlay = () => {
      if (cancelled) return;
      audio.volume = 0.8;
      audio
        .play()
        .then(() => {
          if (!cancelled) setIsPlaying(true);
        })
        .catch(() => {
          // If browser requires another gesture while still in view, retry on next tap/click
          resumeOnGesture = () => {
            if (cancelled || isManuallyPaused) return;
            audio.volume = 0.8;
            audio
              .play()
              .then(() => {
                if (!cancelled) setIsPlaying(true);
              })
              .catch(() => {});
          };
          window.addEventListener("pointerdown", resumeOnGesture, { once: true });
        });
    };

    tryPlay();

    return () => {
      cancelled = true;
      if (resumeOnGesture) {
        window.removeEventListener("pointerdown", resumeOnGesture);
      }
    };
  }, [disabled, isInView, isManuallyPaused]);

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
    <div ref={playerRef} className="w-full max-w-5xl mx-auto mb-16 mt-8 flex flex-col items-center">
      <audio ref={audioRef} src={src} loop />

      {/* Side-by-side Cassette & Spotify-style Photo */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-16 md:gap-14 lg:gap-20">
        {/* Left: Cassette and Button Wrapper */}
        <div className="relative w-80 max-w-full flex-shrink-0">
          {/* Elegant Glassmorphism Cassette Body - VERY PINK */}
          <div className="bg-[#ff9eb5]/60 backdrop-blur-xl rounded-3xl p-6 shadow-[0_15px_30px_rgba(255,158,181,0.4)] border border-white/60 relative overflow-hidden transition-all duration-500 hover:bg-[#ff9eb5]/70 group">
            {/* Delicate Pink Bow */}
            <div className="absolute -top-1 -right-2 pointer-events-none z-20 transform rotate-[15deg] drop-shadow-sm opacity-90 transition-transform group-hover:rotate-[20deg] duration-500">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 12C9 6 3 8 3 12C3 16 9 18 12 12ZM12 12C15 6 21 8 21 12C21 16 15 18 12 12Z"
                  fill="#FDF6F6"
                  stroke="#D9A3A7"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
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
                className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D9A3A7]/30 bg-white/40 shadow-sm relative"
              >
                <div className="w-4 h-4 rounded-full bg-white/80 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D9A3A7]/50" />
                </div>
                <div className="absolute w-[2px] h-12 bg-white/50" />
                <div className="absolute w-12 h-[2px] bg-white/50" />
              </motion.div>

              {/* Minimalist Tape Line */}
              <div className="absolute top-1/2 left-16 right-16 h-[1px] bg-charcoal/20 -translate-y-1/2" />

              {/* Right Spool */}
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D9A3A7]/30 bg-white/40 shadow-sm relative"
              >
                <div className="w-4 h-4 rounded-full bg-white/80 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D9A3A7]/50" />
                </div>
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
              className="bg-white hover:bg-[#FDF6F6] text-[#D9A3A7] w-16 h-16 rounded-full flex items-center justify-center shadow-xl border border-white/50 hover:scale-105 transition-all duration-300 cursor-pointer"
              aria-label={isPlaying ? "Pause song" : "Play song"}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </button>
          </div>
        </div>

        {/* Right: Spotify-style "Now Playing" Photo Canvas for Ria */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-72 sm:w-80 flex-shrink-0"
        >
          {/* Ambient glow when playing */}
          <motion.div
            animate={
              isPlaying
                ? { opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.03, 0.98] }
                : { opacity: 0.2, scale: 1 }
            }
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#ff9eb5]/60 via-[#D9A3A7]/40 to-[#E8B4B8]/60 blur-2xl pointer-events-none"
          />

          {/* Framed Spotify Card */}
          <div className="relative bg-white/75 backdrop-blur-md p-2.5 rounded-3xl shadow-[0_20px_50px_rgba(217,163,167,0.35)] border border-white/80 overflow-hidden">
            {/* Top Now-Playing Pill */}
            <div className="flex items-center justify-between px-2.5 py-1.5 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FDF6F6] border border-[#E8B4B8]/40 flex items-center justify-center">
                  <Music2 className="w-3.5 h-3.5 text-[#D81B60]" />
                </span>
                <span className="font-montserrat text-[11px] font-bold uppercase tracking-widest text-charcoal/70">
                  {isPlaying ? "Now Playing for Ria" : "For My Riu"}
                </span>
              </div>

              {/* Animated Equalizer Bars */}
              <div className="flex items-end gap-[3px] h-3.5 pr-1">
                {[0, 0.2, 0.4].map((delay, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      isPlaying
                        ? { height: ["30%", "100%", "45%", "90%", "30%"] }
                        : { height: "35%" }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 1.1,
                      delay,
                      ease: "easeInOut",
                    }}
                    className="w-[3px] rounded-full bg-[#D81B60]"
                  />
                ))}
              </div>
            </div>

            {/* Full Portrait Photo (no cropping so Spotify bar at bottom stays intact) */}
            <div
              onClick={togglePlay}
              className="relative rounded-2xl overflow-hidden cursor-pointer group"
              title={isPlaying ? "Click to pause" : "Click to play"}
            >
              <Image
                src="/her.png"
                alt="Ria - My Favorite Person"
                width={900}
                height={1200}
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elegant Lyrics Display */}
      <div className="min-h-[8rem] mt-16 w-full max-w-2xl flex items-center justify-center text-center px-4">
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
