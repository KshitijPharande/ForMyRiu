"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Play, Info, ChevronLeft, ChevronRight, Volume2, VolumeX, X, Pause, Film } from "lucide-react";

/* ─── PHASE CONFIG ─── */
type Phase = "intro" | "profiles" | "browse";

/* ─── CONTENT ROWS ─── */
const rows: {
  title: string;
  items: { id: string; type: "video"; src: string; title: string; desc: string }[];
}[] = [
  {
    title: "✂️ Edits I Made for You",
    items: [],
  },
  {
    title: "Her ❤️",
    items: [],
  },
];

/* ════════════════════════════════════════════════════════════════════════════ */
/*  COMPONENT                                                                  */
/* ════════════════════════════════════════════════════════════════════════════ */
export default function NetflixPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [activeVideo, setActiveVideo] = useState<typeof rows[0]["items"][0] | null>(null);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroRef = useRef<HTMLVideoElement>(null);
  const featuredVideo = rows.flatMap((r) => r.items)[0] ?? null;

  /* ─── INTRO TIMER ─── */
  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => setPhase("profiles"), 4200);
      return () => clearTimeout(t);
    }
  }, [phase]);

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  PHASE 1 — NETFLIX INTRO                                               */
  /* ════════════════════════════════════════════════════════════════════════ */
  if (phase === "intro") {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999] overflow-hidden">
        {/* Animated "J" letter — Netflix style zoom */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Glow behind */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0.4] }}
            transition={{ duration: 2.5, times: [0, 0.5, 1] }}
            className="absolute inset-0 blur-[80px] bg-[#E50914] rounded-full scale-150"
          />

          {/* The letter */}
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }}
            className="text-[12rem] md:text-[16rem] font-black text-[#E50914] relative z-10 leading-none select-none"
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", textShadow: "0 0 80px rgba(229,9,20,0.6)" }}
          >
            R
          </motion.h1>
        </motion.div>

        {/* Cinematic fade-out */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1 }}
          className="absolute inset-0 bg-black z-20"
        />
      </div>
    );
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  PHASE 2 — WHO'S WATCHING?                                             */
  /* ════════════════════════════════════════════════════════════════════════ */
  if (phase === "profiles") {
    return (
      <div className="fixed inset-0 bg-[#141414] flex flex-col items-center justify-center z-[9999]">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl text-white font-medium mb-16"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Who&apos;s watching?
        </motion.h2>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setPhase("browse")}
          className="flex flex-col items-center gap-3 group cursor-pointer"
        >
          {/* Profile Avatar */}
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white transition-colors duration-300 relative bg-gradient-to-br from-[#E50914] to-[#ff6b81] flex items-center justify-center">
            <span
              className="text-6xl md:text-7xl font-black text-white select-none"
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
            >
              R
            </span>
          </div>

          {/* Name */}
          <span className="text-[#808080] group-hover:text-white text-lg md:text-xl transition-colors duration-300 tracking-wide">
            Ria
          </span>
        </motion.button>
      </div>
    );
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  PHASE 3 — THE BROWSE DASHBOARD                                        */
  /* ════════════════════════════════════════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-[#141414] text-white overflow-x-hidden">
      {/* ── TOP NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 md:px-12 py-4 bg-gradient-to-b from-black/90 to-transparent">
        <h1
          className="text-2xl md:text-3xl font-extrabold tracking-wider text-[#E50914]"
          style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
        >
          RIAFLIX
        </h1>
        <div className="ml-8 flex gap-5 text-sm text-[#e5e5e5]">
          <Link href="/" className="hover:text-white/80 transition">← Back to Home</Link>
        </div>

        {/* Profile icon */}
        <div className="ml-auto w-8 h-8 rounded overflow-hidden relative bg-gradient-to-br from-[#E50914] to-[#ff6b81] flex items-center justify-center">
          <span className="text-sm font-black text-white select-none">R</span>
        </div>
      </nav>

      {/* ── HERO / BILLBOARD ── */}
      <section className="relative w-full h-[85vh] md:h-[90vh] overflow-hidden bg-gradient-to-br from-[#1f0a0c] via-[#141414] to-[#1a1a1a]">
        {featuredVideo ? (
          <>
            {/* Blurred background fill — gives cinematic look without stretching */}
            <video
              src={featuredVideo.src}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-40"
            />

            {/* Sharp video at native resolution */}
            <video
              ref={heroRef}
              src={featuredVideo.src}
              autoPlay
              loop
              muted={heroMuted}
              playsInline
              className="absolute inset-0 w-full h-full object-contain z-[1]"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <Film className="w-64 h-64 text-[#E50914]" />
          </div>
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent z-[2]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent z-[2]" />

        {/* Hero Content */}
        <div className="absolute bottom-[20%] left-6 md:left-12 z-10 max-w-lg">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-xl"
          >
            A Film About You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-sm md:text-base text-[#d2d2d2] mb-6 leading-relaxed"
          >
            Starring the most beautiful girl in the world, Ria. Every frame is a reminder of why I fell for you.
          </motion.p>

          {featuredVideo ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <button
                onClick={() => setActiveVideo(featuredVideo)}
                className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2.5 rounded-md hover:bg-white/80 transition text-sm md:text-base"
              >
                <Play className="w-5 h-5 fill-black" /> Play
              </button>
              <button
                onClick={() => setActiveVideo(featuredVideo)}
                className="flex items-center gap-2 bg-[#6d6d6e]/70 text-white font-semibold px-6 py-2.5 rounded-md hover:bg-[#6d6d6e]/50 transition text-sm md:text-base"
              >
                <Info className="w-5 h-5" /> More Info
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 font-medium px-5 py-2.5 rounded-md text-sm"
            >
              <Film className="w-4 h-4 text-[#E50914]" />
              Edits &amp; clips for Ria coming soon
            </motion.div>
          )}
        </div>

        {/* Mute toggle */}
        {featuredVideo && (
          <button
            onClick={() => {
              setHeroMuted(!heroMuted);
              if (heroRef.current) heroRef.current.muted = !heroMuted;
            }}
            className="absolute bottom-[20%] right-6 md:right-12 z-10 w-10 h-10 rounded-full border border-white/40 flex items-center justify-center hover:border-white transition"
          >
            {heroMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}
      </section>

      {/* ── CONTENT ROWS ── */}
      <div className="relative z-10 -mt-16 pb-20 space-y-10 px-6 md:px-12">
        {rows.some((r) => r.items.length > 0) ? (
          rows.filter(row => row.items.length > 0).map((row) => (
            <ContentRow key={row.title} title={row.title} items={row.items} onPlay={setActiveVideo} />
          ))
        ) : (
          <div className="bg-[#181818] border border-white/10 rounded-xl p-8 text-center max-w-xl mx-auto">
            <p className="text-lg font-semibold text-white mb-2">Riaflix Shelf is Ready 🍿</p>
            <p className="text-sm text-white/60">
              Drop new edits and clips into <code className="text-[#E50914]">public/Netflix/</code> whenever you&apos;re ready and add them to <code className="text-white/80">rows</code>.
            </p>
          </div>
        )}
      </div>

      {/* ── FULL-SCREEN VIDEO PLAYER ── */}
      <AnimatePresence>
        {activeVideo && (
          <VideoPlayer video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════ */
/*  CONTENT ROW (horizontal slider)                                            */
/* ════════════════════════════════════════════════════════════════════════════ */
function ContentRow({
  title,
  items,
  onPlay,
}: {
  title: string;
  items: typeof rows[0]["items"];
  onPlay: (v: typeof rows[0]["items"][0]) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="group/row">
      <h3 className="text-lg md:text-xl font-bold mb-3 text-[#e5e5e5]">{title}</h3>

      <div className="relative">
        {/* Scroll Arrows */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 z-10 w-10 bg-black/50 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/80"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 z-10 w-10 bg-black/50 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/80"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Scrollable cards */}
        <div ref={scrollRef} className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth">
          {items.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.08, zIndex: 20 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="flex-shrink-0 w-[240px] md:w-[300px] rounded-md overflow-hidden cursor-pointer relative group/card"
              onClick={() => onPlay(item)}
            >
              {/* Thumbnail — use video poster frame */}
              <div className="aspect-video bg-[#2f2f2f] relative overflow-hidden">
                <video
                  src={item.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  onMouseEnter={(e) => { e.currentTarget.currentTime = 0; e.currentTarget.play().catch(() => {}); }}
                  onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                />
                {/* Play icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Card Info */}
              <div className="bg-[#181818] p-3 opacity-0 group-hover/card:opacity-100 transition-opacity absolute bottom-0 left-0 right-0 translate-y-full group-hover/card:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-semibold text-white truncate">{item.title}</p>
                <p className="text-[10px] text-[#808080] mt-1 line-clamp-2">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════ */
/*  FULL-SCREEN VIDEO PLAYER                                                   */
/* ════════════════════════════════════════════════════════════════════════════ */
function VideoPlayer({
  video,
  onClose,
}: {
  video: typeof rows[0]["items"][0];
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {});

    const onTime = () => {
      if (vid.duration) setProgress((vid.currentTime / vid.duration) * 100);
    };
    vid.addEventListener("timeupdate", onTime);
    return () => vid.removeEventListener("timeupdate", onTime);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) { vid.play(); setIsPlaying(true); }
    else { vid.pause(); setIsPlaying(false); }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={video.src}
        autoPlay
        playsInline
        className="w-full h-full object-contain"
      />

      {/* Controls overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: showControls ? 1 : 0 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Close Button */}
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80 transition pointer-events-auto"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-auto">
          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/20 rounded-full mb-4 cursor-pointer" onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            if (videoRef.current) videoRef.current.currentTime = pct * (videoRef.current.duration || 0);
          }}>
            <div className="h-full bg-[#E50914] rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex items-center gap-4">
            <button onClick={(e) => { e.stopPropagation(); togglePlay(); }} className="hover:scale-110 transition">
              {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-0.5" />}
            </button>
            <div>
              <p className="text-sm font-bold">{video.title}</p>
              <p className="text-xs text-white/60">{video.desc}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
