"use client";
import { useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export default function EndingSection() {
  const [kisses, setKisses] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [showSurprise, setShowSurprise] = useState(false);
  const [surpriseTab, setSurpriseTab] = useState<string | null>(null);
  const [redeemedCoupons, setRedeemedCoupons] = useState<Record<string, boolean>>({});

  const triggerKiss = () => {
    const colors = ['#ff0000', '#ff69b4', '#ff1493', '#ffffff'];
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors,
      shapes: ['heart' as any]
    });

    const count = 6;
    const newKisses = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      size: 40 + Math.random() * 60
    }));

    setKisses(prev => [...prev, ...newKisses]);
    
    setTimeout(() => {
      setKisses(prev => prev.filter(k => !newKisses.some(nk => nk.id === k.id)));
    }, 1500);
  };

  const triggerCuddlesEffects = () => {
    // Heart sparkles
    const colors = ['#ffb6c1', '#ffc0cb', '#ffe4e1', '#e8b4b8'];
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.7 },
      colors: colors,
      shapes: ['heart' as any]
    });
  };

  const handleRedeemCoupon = (couponName: string) => {
    setRedeemedCoupons(prev => ({ ...prev, [couponName]: true }));
    // Trigger sweet heart particles
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#E8B4B8', '#D4A5A5', '#ffe4e1'],
      shapes: ['heart' as any]
    });

    // Prefill WhatsApp text
    const text = encodeURIComponent(`Kshitij, I want to claim my love coupon: "${couponName}"! 🎟️💖`);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=918796644348&text=${text}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  const coupons = [
    { id: "massage", emoji: "💆‍♀️🕯️", name: "Cozy Mood + Full Body Massage" },
    { id: "food", emoji: "🍔🍦", name: "Favorite Food & Ice Cream Delivery" },
    { id: "bike", emoji: "🏍️✨", name: "Bike Ride" },
    { id: "rest", emoji: "👑", name: "Whole Day Exclusive Rest Day", desc: "Kshitij serves as your personal attendant, and he can't say no to anything! 💖" }
  ];

  return (
    <section className="py-32 flex flex-col items-center justify-center bg-transparent relative z-10 text-center px-4">
      {/* Popping Kisses Layer */}
      <AnimatePresence>
        {kisses.map((kiss) => (
          <motion.div
            key={kiss.id}
            initial={{ scale: 0, opacity: 0, rotate: -30 }}
            animate={{ 
              scale: [0, 1.5, 1], 
              opacity: [0, 1, 1, 0],
              rotate: [-30, 10, 0],
              y: -50
            }}
            transition={{ duration: 1.2, ease: "backOut" }}
            className="fixed z-[100] pointer-events-none select-none"
            style={{ 
              left: `${kiss.x}%`, 
              top: `${kiss.y}%`,
              fontSize: `${kiss.size}px`
            }}
          >
            😘
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-2xl mx-auto"
      >
        {/* Double Buttons Wrapper */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerKiss}
            className="bg-gradient-to-r from-[#D9A3A7] to-[#E8B4B8] text-white px-8 py-4 rounded-full font-bold tracking-widest uppercase shadow-xl hover:shadow-2xl transition-all border-2 border-white/50 cursor-pointer"
          >
            Click for a Kiss 😘
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setShowSurprise(true); setSurpriseTab(null); }}
            className="bg-white text-[#D9A3A7] hover:bg-[#FFF5F5] px-8 py-4 rounded-full font-bold tracking-widest uppercase shadow-md hover:shadow-lg transition-all border-2 border-[#E8B4B8]/30 cursor-pointer"
          >
            A Small Surprise 🎁
          </motion.button>
        </div>
      </motion.div>

      {/* Period Comfort Overlay Modal */}
      <AnimatePresence>
        {showSurprise && (
          <div className="fixed inset-0 z-50 bg-[#4A4A4A]/30 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#FFF5F5] border-2 border-[#E8B4B8]/40 p-6 rounded-3xl w-full max-w-md shadow-2xl relative"
            >
              {/* Close button */}
              <button 
                onClick={() => setShowSurprise(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#E8B4B8]/20 transition text-[#4A4A4A]/40 hover:text-[#4A4A4A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="text-center mb-6">
                <span className="text-3xl">🌸</span>
                <h3 className="font-dancing text-3xl text-[#D4A5A5] mt-2">Your Comfort Kit</h3>
                <p className="text-xs text-[#4A4A4A]/50 mt-1">Whenever you need a little boost or a reminder of how amazing you are, here is a cozy care package made just for you, Ria! 💕</p>
              </div>

              {/* Main Content (Tabs) */}
              {!surpriseTab ? (
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => { setSurpriseTab("cuddles"); triggerCuddlesEffects(); }}
                    className="p-4 rounded-2xl bg-white border border-[#E8B4B8]/20 hover:border-[#E8B4B8]/50 hover:shadow-sm text-center transition cursor-pointer flex items-center justify-center gap-3 w-full"
                  >
                    <span className="text-2xl">🧸</span>
                    <span className="text-sm font-semibold text-[#4A4A4A]/80">Warm Cuddles</span>
                  </button>

                  <button 
                    onClick={() => setSurpriseTab("coupons")}
                    className="p-4 rounded-2xl bg-white border border-[#E8B4B8]/20 hover:border-[#E8B4B8]/50 hover:shadow-sm text-center transition cursor-pointer flex items-center justify-center gap-3 w-full"
                  >
                    <span className="text-2xl">🎟️</span>
                    <span className="text-sm font-semibold text-[#4A4A4A]/80">Love Coupons</span>
                  </button>

                  <button 
                    onClick={() => setSurpriseTab("letter")}
                    className="p-4 rounded-2xl bg-white border border-[#E8B4B8]/20 hover:border-[#E8B4B8]/50 hover:shadow-sm text-center transition cursor-pointer flex items-center justify-center gap-3 w-full"
                  >
                    <span className="text-2xl">💌</span>
                    <span className="text-sm font-semibold text-[#4A4A4A]/80">Read Letter</span>
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white p-5 rounded-2xl border border-[#E8B4B8]/25 min-h-[220px] flex flex-col justify-between"
                >
                  {/* Tab Details */}
                  <div>
                    {/* COMBINED: Warm Cuddles tab */}
                    {surpriseTab === "cuddles" && (
                      <div className="text-center py-2">
                        <motion.div
                          animate={{ scale: [1, 1.05, 1], rotate: [-2, 2, -2] }}
                          transition={{ repeat: Infinity, duration: 3 }}
                          className="w-16 h-16 bg-[#E8B4B8]/20 rounded-full flex items-center justify-center mx-auto mb-3"
                        >
                          <span className="text-3xl">🧸</span>
                        </motion.div>
                        <h4 className="font-semibold text-sm text-[#4A4A4A] mb-1.5">Warm Cuddles Applied!</h4>
                        <p className="text-[10.5px] text-[#4A4A4A]/60 leading-relaxed">
                          Imagine being wrapped in the softest blanket with my arms around you, my fingers running slowly through your hair while all your stress melts away. Rest your head on my shoulder, breathe easy, and know you are so deeply loved. 🧸💕
                        </p>
                      </div>
                    )}

                    {/* NEW: Coupons tab */}
                    {surpriseTab === "coupons" && (
                      <div className="space-y-3">
                        <h4 className="font-semibold text-xs text-[#4A4A4A]/80 mb-2 border-b border-[#E8B4B8]/15 pb-1 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#D4A5A5]" /> Redeem your Love Coupons:
                        </h4>
                        <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1 scrollbar-thin">
                          {coupons.map((coupon) => {
                            const isRedeemed = redeemedCoupons[coupon.id];
                            return (
                              <div 
                                key={coupon.id}
                                className={`p-2.5 rounded-xl border border-dashed text-left transition flex items-center justify-between gap-3 ${
                                  isRedeemed 
                                    ? "bg-[#B8E0D2]/5 border-[#B8E0D2]/40 opacity-70" 
                                    : "bg-[#FFF5F5]/30 border-[#E8B4B8]/30 hover:bg-[#E8B4B8]/5"
                                }`}
                              >
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-sm">{coupon.emoji}</span>
                                    <span className="text-[10.5px] font-semibold text-[#4A4A4A]/80 truncate">{coupon.name}</span>
                                  </div>
                                  {coupon.desc && (
                                    <p className="text-[9px] text-[#4A4A4A]/50 leading-tight mt-0.5">{coupon.desc}</p>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  disabled={isRedeemed}
                                  onClick={() => handleRedeemCoupon(coupon.id)}
                                  className={`px-2.5 py-1 rounded-lg text-[9px] font-semibold transition cursor-pointer flex-shrink-0 ${
                                    isRedeemed 
                                      ? "bg-[#B8E0D2]/20 text-[#7FB69A] cursor-default" 
                                      : "bg-[#E8B4B8] text-white hover:bg-[#D4A5A5] shadow-xs"
                                  }`}
                                >
                                  {isRedeemed ? "Claimed ✨" : "Claim 💖"}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Love Letter tab */}
                    {surpriseTab === "letter" && (
                      <div className="text-left font-montserrat text-[10.5px] text-[#4A4A4A]/70 leading-relaxed max-h-[220px] overflow-y-auto pr-1">
                        <p className="font-dancing text-xl text-[#D4A5A5] mb-2">My Dearest Ria,</p>
                        <p className="mb-2">Whenever you ever doubt yourself for even a second, I want you to read this and remember who you are. You are enough, more than enough, in every single way.</p>
                        <p className="mb-2">You are so strong, driven, and ambitious, and I see how hard you work for your dreams. You are going to be so successful and achieve everything you set your mind to, and I will always be right here cheering the loudest for you, my Bunny.</p>
                        <p className="text-right italic mt-2 font-dancing text-base text-[#D4A5A5]">- Xitij 💖</p>
                      </div>
                    )}
                  </div>

                  {/* Back button */}
                  <button 
                    onClick={() => setSurpriseTab(null)}
                    className="mt-4 text-[10px] font-semibold text-[#D4A5A5] hover:text-[#E8B4B8] transition cursor-pointer flex items-center justify-center gap-1 w-full border-t border-[#E8B4B8]/10 pt-2"
                  >
                    ← Back to Kit
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
