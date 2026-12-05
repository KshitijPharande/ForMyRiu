"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

// Verified NASA Landsat tile URLs spelling RIA
const letterTiles: Record<string, string[]> = {
  R: [
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/r-0-LagoMenendez-Argentina.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/r-1-ProvinceofSondrio-Italy.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/r-2-florida-keys.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/r-3-canyonlandsNationalPark-utah.png",
  ],
  I: [
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/i-1-Canandaigua-Lake-NewYork.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/i-2-EtoshaNationalPark-Namibia.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/i-3-djebelOuarkziz-morocco.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/i-4-HoluhraunIceField-iceland.png",
  ],
  A: [
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/a-0-hickman-Kentucky.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/a-1-FarmIsland-Maine.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/a-2-guakhmaz-azerbaijan.png",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/landsat/your-name-in-landsat-images/a-3-YukonDelta-Alaska.png",
  ],
};

export default function NasaSection() {
  const [images, setImages] = useState<{ letter: string; url: string }[]>([]);

  useEffect(() => {
    const name = "RIA";
    const selectedImages = name.split("").map((letter) => {
      const options = letterTiles[letter] || [];
      const rand = Math.floor(Math.random() * options.length);
      return {
        letter,
        url: options[rand],
      };
    });
    setImages(selectedImages);
  }, []);

  if (images.length === 0) return null;

  return (
    <section className="min-h-[80vh] py-24 px-6 md:px-12 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-dancing text-[#D9A3A7] mb-4">
          Your Name in The World
        </h2>
        <p className="text-sm md:text-base font-montserrat uppercase tracking-[0.2em] text-charcoal/60 max-w-2xl mx-auto">
          NASA&apos;s Landsat satellites have captured the Earth in a way that spells out your name. Every time you look, the world finds a new way to show you.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
        {images.map((item, index) => (
          <motion.div
            key={`${item.url}-${index}`}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative aspect-square rounded-xl overflow-hidden shadow-xl group"
          >
            <Image
              src={item.url}
              alt={`Letter ${item.letter} from Landsat`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Satellite Metadata Overlay */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />

            <div className="absolute bottom-2 right-2 z-20 text-[8px] md:text-[10px] text-white/70 font-mono tracking-tighter bg-black/30 px-1 rounded">
              LS_EXT_DATA_{item.letter}_{index}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="inline-block p-6 border border-[#D9A3A7]/30 rounded-2xl bg-white/50 backdrop-blur-sm shadow-inner">
          <p className="font-dancing text-2xl md:text-3xl text-charcoal/80 italic mb-2">
            &quot;Proof that you are literally written in the stars... and the land.&quot;
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-[1px] bg-[#D9A3A7]"></span>
            <p className="font-montserrat text-[10px] uppercase tracking-widest text-[#D9A3A7]">Real Satellite Data via NASA Landsat</p>
            <span className="w-4 h-[1px] bg-[#D9A3A7]"></span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
