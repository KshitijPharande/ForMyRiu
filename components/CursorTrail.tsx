"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CursorTrail() {
  const [trails, setTrails] = useState<{ id: number; x: number; y: number; symbol: string }[]>([]);

  useEffect(() => {
    let idCounter = 0;
    const symbols = ["✨", "🌟", "💫"];
    
    const handleMouseMove = (e: MouseEvent) => {
      // Throttle emission
      if (Math.random() > 0.25) return;
      
      const newTrail = { 
        id: idCounter++, 
        x: e.clientX, 
        y: e.clientY,
        symbol: symbols[Math.floor(Math.random() * symbols.length)]
      };
      
      setTrails((prev) => [...prev, newTrail]);
      
      setTimeout(() => {
        setTrails((prev) => prev.filter((t) => t.id !== newTrail.id));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <AnimatePresence>
        {trails.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 1, scale: 0.5, y: t.y, x: t.x, rotate: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: t.y + 40, rotate: 180 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute text-xl"
            style={{ left: -10, top: -10 }}
          >
            {t.symbol}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
