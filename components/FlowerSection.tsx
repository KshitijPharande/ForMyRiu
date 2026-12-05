"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const SUNFLOWER_URL = "https://assets.pauwee.com/color/flowers/sunflower.webp";
const ROSE_URL = "https://assets.pauwee.com/color/flowers/rose.webp";
const LILY_URL = "https://assets.pauwee.com/color/flowers/lily.webp";

export default function FlowerSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#FFF5F5] flex flex-col items-center justify-center overflow-hidden py-20 pb-36">
      {/* Bouquet Container */}
      <div className="relative w-[500px] min-h-[500px] flex flex-col items-center justify-center mt-6">
        {/* Background Pale Yellow Circle */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[380px] h-[380px] md:w-[460px] md:h-[460px] bg-[#F5F5DC] rounded-full -z-10"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Background Bush */}
        <motion.div
          className="absolute top-1/2 left-1/2 z-0 w-[600px] h-[500px]"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{ rotate: [-2, 2, -2] }}
            style={{ transformOrigin: "bottom center" }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          >
            <Image
              src="https://assets.pauwee.com/color/bush/bush-1.png"
              alt="bush background"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </motion.div>

        {/* The Flowers: 2 Sunflowers -> 2 Roses -> 2 Stacked Lilies */}
        <div className="relative z-[5] flex flex-col items-center justify-center m-auto -mt-4">
          {/* Row 1: Two Sunflowers */}
          <div className="flex items-center justify-center -space-x-4 relative z-[2]">
            <motion.div
              className="flex relative justify-center items-center"
              style={{ transformOrigin: "bottom center" }}
              animate={{ rotate: [-1.2, 1.5, -1.2] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Image
                  src={SUNFLOWER_URL}
                  alt="sunflower"
                  width={160}
                  height={160}
                  className="relative transition-transform hover:scale-105"
                  style={{ transform: "rotate(-0.1deg)" }}
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="flex relative justify-center items-center"
              style={{ transformOrigin: "bottom center" }}
              animate={{ rotate: [1.5, -1.5, 1.5] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.35 }}
              >
                <Image
                  src={SUNFLOWER_URL}
                  alt="sunflower"
                  width={160}
                  height={160}
                  className="relative transition-transform hover:scale-105"
                  style={{ transform: "rotate(-4deg)" }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Row 2: Two Red Roses */}
          <div className="flex items-center justify-center -space-x-2 -mt-14 relative z-[4]">
            <motion.div
              className="flex relative justify-center items-center"
              style={{ transformOrigin: "bottom center" }}
              animate={{ rotate: [-1.5, 1.2, -1.5] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Image
                  src={ROSE_URL}
                  alt="rose"
                  width={120}
                  height={120}
                  className="relative transition-transform hover:scale-105"
                  style={{ transform: "rotate(2.6deg)" }}
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="flex relative justify-center items-center"
              style={{ transformOrigin: "bottom center" }}
              animate={{ rotate: [1.2, -1.5, 1.2] }}
              transition={{ repeat: Infinity, duration: 5.8, ease: "easeInOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.65 }}
              >
                <Image
                  src={ROSE_URL}
                  alt="rose"
                  width={120}
                  height={120}
                  className="relative transition-transform hover:scale-105"
                  style={{ transform: "rotate(-1.6deg)" }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Row 3 & 4: Two Purple Lilies Stacked Center */}
          <motion.div
            className="flex relative justify-center items-center -mt-14 z-[6]"
            style={{ transformOrigin: "bottom center" }}
            animate={{ rotate: [-1, 1.8, -1] }}
            transition={{ repeat: Infinity, duration: 6.2, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Image
                src={LILY_URL}
                alt="lily"
                width={155}
                height={155}
                className="relative transition-transform hover:scale-105"
                style={{ transform: "rotate(4.5deg)" }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="flex relative justify-center items-center -mt-16 z-[8]"
            style={{ transformOrigin: "bottom center" }}
            animate={{ rotate: [1.5, -1.2, 1.5] }}
            transition={{ repeat: Infinity, duration: 6.8, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.95 }}
            >
              <Image
                src={LILY_URL}
                alt="lily"
                width={160}
                height={160}
                className="relative transition-transform hover:scale-105"
                style={{ transform: "rotate(4.7deg)" }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Foreground Bush Overlay */}
        <motion.div
          className="absolute top-1/2 left-1/2 z-10 w-[600px] h-[500px] pointer-events-none"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{ rotate: [2, -2, 2] }}
            style={{ transformOrigin: "bottom center" }}
            transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
          >
            <Image
              src="https://assets.pauwee.com/color/bush/bush-1-top.png"
              alt="bush foreground"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </motion.div>

        {/* The Card */}
        <motion.div
          className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 z-20 bg-[#FDFAF6] border-[1.5px] border-black px-7 py-7 w-[340px] max-w-[90vw] transform -rotate-2"
          style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.8)" }}
          initial={{ opacity: 0, y: 50, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
        >
          <div className="font-mono text-gray-900 text-[14px] tracking-tight flex flex-col gap-4 font-semibold leading-relaxed">
            <p>Dear Ria,</p>
            <p className="ml-2">
              To my most beautiful princess, my bunny, my manimeow, my love, my heart, here is something you absolutely deserve.
            </p>
            <div className="flex flex-col items-end mt-2 mr-2">
              <p>- Xitij</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
