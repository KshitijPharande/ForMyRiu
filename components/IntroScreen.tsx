"use client";

import { motion } from "framer-motion";

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 z-50 bg-blush relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
    >
      <motion.h1
        className="text-4xl md:text-6xl font-light mb-6 tracking-wide"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        To the Love of My Life, Ria
      </motion.h1>

      <motion.p
        className="text-2xl md:text-3xl font-dancing mb-12 text-[#E8B4B8]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        I made something just for you... wanna see?
      </motion.p>

      <motion.button
        onClick={onComplete}
        className="bg-[#E8B4B8] text-white px-8 py-4 rounded-full text-lg shadow-lg hover:opacity-90 transition-opacity"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          y: [0, -5, 0]
        }}
        transition={{ 
          opacity: { delay: 2.5, duration: 0.5 },
          scale: { delay: 2.5, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut", delay: 3 }
        }}
      >
        Yes, show me 💕
      </motion.button>
    </motion.div>
  );
}
