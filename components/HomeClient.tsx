"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import FlowerSection from "@/components/FlowerSection";
import LetterSection from "@/components/LetterSection";
import CassettePlayer from "@/components/CassettePlayer";
import TogetherSection from "@/components/TogetherSection";
import NasaSection from "@/components/NasaSection";
import FloatingHearts from "@/components/FloatingHearts";
import CursorTrail from "@/components/CursorTrail";
import EndingSection from "@/components/EndingSection";
import Navbar from "@/components/Navbar";

export default function HomeClient({ polaroidImages }: { polaroidImages: string[] }) {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative flex-1 w-full bg-blush font-sans">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroScreen key="intro" onComplete={handleIntroComplete} />
        ) : (
          <div key="content" className="w-full relative z-10">
            <Navbar />
            <CursorTrail />
            <FloatingHearts />
            <FlowerSection />
            <LetterSection />
            <section className="py-20 px-6 max-w-6xl mx-auto relative z-10">
              <CassettePlayer src="/song/song.mp3" label="Songs that remind me of you" />
            </section>
            <TogetherSection images={polaroidImages} />
            <NasaSection />
            <EndingSection />
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
