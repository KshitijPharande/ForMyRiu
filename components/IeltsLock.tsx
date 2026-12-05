"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Lock, Sparkles, ArrowLeft } from "lucide-react";

interface IeltsLockProps {
  children: React.ReactNode;
  variant?: "blush" | "dark";
  compactPreview?: boolean;
  showBackButton?: boolean;
}

export default function IeltsLock({
  children,
  variant = "blush",
  compactPreview = false,
  showBackButton = false,
}: IeltsLockProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`relative w-full overflow-hidden ${
        compactPreview ? "h-[85vh] min-h-[540px]" : "min-h-screen"
      } ${isDark ? "bg-[#141414]" : "bg-blush"}`}
    >
      {/* Blurred Teaser Content */}
      <div
        className="w-full h-full blur-xl scale-[1.03] opacity-55 pointer-events-none select-none"
        aria-hidden="true"
      >
        {children}
      </div>

      {/* Soft Gradient Veil */}
      <div
        className={`absolute inset-0 z-20 ${
          isDark
            ? "bg-black/60 backdrop-blur-md"
            : "bg-[#FFF5F5]/55 backdrop-blur-md"
        }`}
      />

      {/* Centered Lock Card */}
      <div className="absolute inset-0 z-30 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`max-w-md w-full rounded-3xl p-8 md:p-10 text-center shadow-2xl relative overflow-hidden ${
            isDark
              ? "bg-[#1c1c22]/90 border border-white/15 text-white"
              : "bg-white/85 border-2 border-[#E8B4B8]/50 text-charcoal"
          }`}
        >
          {/* Ambient glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#D9A3A7]/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#E8B4B8]/20 rounded-full blur-2xl pointer-events-none" />

          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border shadow-inner ${
              isDark
                ? "bg-white/5 border-white/15 text-[#D9A3A7]"
                : "bg-[#FDF6F6] border-[#E8B4B8]/40 text-[#D9A3A7]"
            }`}
          >
            <Lock className="w-7 h-7" />
          </motion.div>

          <div className="inline-flex items-center gap-1.5 text-[10px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#D9A3A7] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Locked For Now
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h2 className="font-dancing text-4xl md:text-5xl text-[#D9A3A7] mb-5 leading-tight">
            Waiting for You, My Riu
          </h2>

          <p
            className={`font-montserrat text-sm md:text-base leading-relaxed mb-4 font-medium ${
              isDark ? "text-white/85" : "text-charcoal/85"
            }`}
          >
            Rest of things will be unlocked after your IELTS exam, my Riu. Hope
            you can understand 💕
          </p>

          <p
            className={`font-montserrat text-xs leading-relaxed ${
              isDark ? "text-white/50" : "text-charcoal/50"
            }`}
          >
            Go crush your exam first. Everything else here is waiting right
            where I left it for you 🌸
          </p>

          {showBackButton && (
            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-2 bg-gradient-to-r from-[#D9A3A7] to-[#E8B4B8] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Your Flowers
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
