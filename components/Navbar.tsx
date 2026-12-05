"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Lock } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);

  // The Navbar mounts AFTER the intro completes on the home page.
  // The flower animations take about 2.5 seconds to fully complete.
  // So we delay the Navbar entrance by 2.5s on the home page.
  const delay = isHome ? 2.5 : 0;

  const links = [
    { href: "/", label: "Home", locked: false },
    { href: "/jar", label: "Surprise #2", locked: true },
    { href: "/netflix", label: "Surprise #3", locked: true },
  ];

  return (
    <>
      {/* Responsive Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay }}
        className="sticky top-0 z-50 w-full px-6 py-4 flex justify-between md:justify-center items-center bg-white/10 backdrop-blur-[2px] border-b border-[#E8B4B8]/20"
      >
        {/* DESKTOP NAV VIEW (Hidden on mobile, centered links row) */}
        <div className="hidden md:flex items-center justify-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-dancing text-2xl transition-colors hover:text-[#D9A3A7] inline-flex items-center gap-1.5 ${
                  isActive ? "text-[#D9A3A7]" : "text-charcoal"
                }`}
              >
                {link.label}
                {link.locked && <Lock className="w-3.5 h-3.5 text-[#D9A3A7]/70" />}
              </Link>
            );
          })}
        </div>

        {/* MOBILE NAV VIEW (Hidden on desktop, brand + hamburger button) */}
        <div className="flex md:hidden items-center justify-between w-full">
          <Link href="/" className="font-dancing text-2xl text-[#D4A5A5] hover:opacity-80 transition select-none">
            Ria & Kshitij 🌸
          </Link>

          {/* Burger Trigger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-white/60 hover:bg-[#E8B4B8]/20 border border-[#E8B4B8]/30 text-[#D4A5A5] hover:text-[#D4A5A5] transition cursor-pointer flex items-center justify-center shadow-sm"
            title="Navigation Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE FULL-SCREEN MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#FFF5F5]/95 backdrop-blur-md md:hidden"
          >
            {/* Close Button at top-right for mobile user convenience */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-6 p-2 rounded-xl bg-white/60 border border-[#E8B4B8]/30 text-[#D4A5A5] transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Vertical Link stacked menu */}
            <div className="flex flex-col items-center justify-center gap-5 py-8">
              {links.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-dancing text-3xl transition-all duration-300 inline-flex items-center gap-2 ${
                        isActive 
                          ? "text-[#D4A5A5] font-semibold drop-shadow-sm scale-105" 
                          : "text-[#4A4A4A]/70 hover:text-[#D4A5A5]"
                      }`}
                    >
                      {link.label}
                      {link.locked && <Lock className="w-4 h-4 text-[#D9A3A7]/70" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[9px] text-[#4A4A4A]/30 font-montserrat uppercase tracking-widest mt-4"
            >
              Made with love by Kshitij 💖
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
