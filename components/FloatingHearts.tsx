"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    // Generate random hearts on client to avoid hydration mismatch
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 15, // 15-30s float up
      delay: Math.random() * 10,
      size: Math.random() * 15 + 10, // 10-25px
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.3, 0.3, 0],
            x: Math.random() > 0.5 ? [0, 30, -30, 0] : [0, -30, 30, 0],
          }}
          transition={{
            y: { duration: heart.duration, repeat: Infinity, delay: heart.delay, ease: "linear" },
            opacity: { duration: heart.duration, repeat: Infinity, delay: heart.delay, ease: "linear" },
            x: { duration: heart.duration / 3, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
          }}
          style={{
            position: "absolute",
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            color: "#FFB6C1",
            textShadow: "0 0 10px rgba(255, 182, 193, 0.5)",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
