"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Camera } from "lucide-react";

const defaultCaptions = [
  "First memory together 💕",
  "Laughing way too hard ✨",
  "My favorite person 🌸",
  "Us against the world 💞",
  "Always & forever 💖",
  "Pure happiness 🌷",
  "My safe place ❤️",
];

// Desktop pile positions
const desktopPositions = [
  { rotate: -10, x: -150, y: -50, zIndex: 1 },
  { rotate: 5, x: 50, y: -80, zIndex: 2 },
  { rotate: -5, x: -50, y: 50, zIndex: 3 },
  { rotate: 12, x: 120, y: 20, zIndex: 4 },
  { rotate: -15, x: 0, y: -10, zIndex: 5 },
  { rotate: 8, x: -110, y: 40, zIndex: 6 },
  { rotate: -7, x: 90, y: -35, zIndex: 7 },
];

// Tighter mobile pile positions so cards never clip off-screen
const mobilePositions = [
  { rotate: -8, x: -42, y: -28, zIndex: 1 },
  { rotate: 6, x: 40, y: -34, zIndex: 2 },
  { rotate: -5, x: -34, y: 30, zIndex: 3 },
  { rotate: 9, x: 44, y: 18, zIndex: 4 },
  { rotate: -12, x: 0, y: -4, zIndex: 5 },
  { rotate: 7, x: -38, y: 10, zIndex: 6 },
  { rotate: -6, x: 36, y: -12, zIndex: 7 },
];

export default function TogetherSection({ images = [] }: { images?: string[] }) {
  const pileRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const activePositions = isMobile ? mobilePositions : desktopPositions;

  const polaroids: { src?: string; caption: string }[] =
    images.length > 0
      ? images.map((src, idx) => ({
          src,
          caption: defaultCaptions[idx % defaultCaptions.length],
        }))
      : defaultCaptions.slice(0, 5).map((caption) => ({ caption }));

  return (
    <section className="min-h-screen py-24 md:py-32 px-4 flex flex-col items-center justify-center relative z-10 bg-[#FAFAFA] overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-28 relative z-20"
      >
        <h2 className="text-4xl md:text-5xl font-dancing text-[#D9A3A7] mb-4">
          Us.
        </h2>
        <p className="text-sm font-montserrat uppercase tracking-[0.2em] text-charcoal/60">
          Moments with my Riu
        </p>
      </motion.div>

      {/* Interactive Polaroid Pile */}
      <div
        ref={pileRef}
        className="relative w-full max-w-2xl h-[360px] md:h-[420px] flex items-center justify-center"
      >
        {polaroids.map((item, index) => {
          const pos = activePositions[index % activePositions.length];
          return (
            <motion.div
              key={item.src ?? item.caption}
              drag
              dragConstraints={pileRef}
              dragElastic={0.15}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              whileDrag={{ scale: 1.08, zIndex: 50, rotate: 0 }}
              initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: pos.rotate,
                x: pos.x,
                y: pos.y,
              }}
              viewport={{ once: true }}
              transition={{ type: "spring", damping: 15, delay: index * 0.1 }}
              className="absolute bg-white p-3 pb-5 md:p-4 md:pb-6 shadow-xl border border-gray-100 rounded-sm cursor-grab active:cursor-grabbing touch-none"
              style={{
                zIndex: pos.zIndex + index,
              }}
            >
              <div className="relative w-36 h-44 sm:w-44 sm:h-52 md:w-56 md:h-64 overflow-hidden bg-gradient-to-br from-[#FFF5F5] via-[#FDF0F2] to-[#F9E4E7] border border-[#E8B4B8]/25 flex flex-col items-center justify-center p-4 text-center">
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    className="object-cover pointer-events-none"
                    sizes="(max-width: 768px) 160px, 224px"
                  />
                ) : (
                  <>
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 flex items-center justify-center mb-2.5 shadow-sm border border-[#E8B4B8]/30">
                      <Camera className="w-4 h-4 md:w-5 md:h-5 text-[#D9A3A7]" />
                    </div>
                    <p className="font-montserrat text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-semibold">
                      Photo Coming Soon
                    </p>
                  </>
                )}
              </div>

              <p className="font-dancing text-lg md:text-xl text-charcoal/80 text-center mt-2.5 md:mt-3">
                {item.caption}
              </p>

              {/* Cute tape */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-white/60 shadow-sm rotate-3 backdrop-blur-sm border border-gray-100/60" />
            </motion.div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 md:mt-24 text-charcoal/40 font-montserrat text-xs uppercase tracking-widest text-center"
      >
        You can drag the photos around!
      </motion.p>
    </section>
  );
}
