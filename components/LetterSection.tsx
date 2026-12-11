"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LetterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const envelopeFlapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const envelopeBackRef = useRef<HTMLDivElement>(null);
  const envelopeFrontRef = useRef<HTMLDivElement>(null);
  const envelopeFlapInsideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });

        // 1. Envelope flap opens
        tl.to(envelopeFlapRef.current, {
          rotateX: 180,
          duration: 1,
          ease: "power1.inOut",
        })
          // 2. Letter peeks out
          .to(letterRef.current, {
            yPercent: -15,
            zIndex: 40,
            duration: 1,
            ease: "power2.out",
          })
          // 3. Envelope falls away, Letter moves to center (avoid scaling past mobile viewport)
          .to(
            [
              envelopeBackRef.current,
              envelopeFlapRef.current,
              envelopeFlapInsideRef.current,
              envelopeFrontRef.current,
            ],
            {
              y: 800,
              opacity: 0,
              duration: 1.5,
              ease: "power2.in",
            }
          )
          .to(
            letterRef.current,
            {
              yPercent: 0,
              scale: isDesktop ? 1.1 : 1,
              duration: 1.5,
              ease: "power2.out",
            },
            "<"
          )
          // 4. Pause so the letter stays readable while scrolling
          .to({}, { duration: 6 });
      },
      containerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[240vh] md:h-[300vh] bg-[#FFF5F5]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 py-6 md:p-6 overflow-hidden">
        <div className="relative w-full max-w-2xl min-h-[430px] aspect-[3/4] sm:min-h-0 sm:aspect-[1/1] md:aspect-[3/2] perspective-[1500px]">
          {/* Envelope Back */}
          <div
            ref={envelopeBackRef}
            className="absolute inset-0 bg-gradient-to-br from-[#D9A3A7] to-[#C99397] rounded-xl shadow-inner z-0 border border-white/20"
          ></div>

          {/* Letter */}
          <div
            ref={letterRef}
            className="absolute inset-x-2 top-2 bottom-2 md:inset-x-4 md:top-4 md:bottom-4 bg-[#FFFDFD] rounded-lg shadow-2xl p-5 sm:p-6 md:p-8 z-10 flex flex-col justify-center overflow-y-auto border border-[#F5E6E8]"
            style={{
              backgroundImage: "radial-gradient(#F5E6E8 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <div className="font-dancing text-[17px] sm:text-lg md:text-xl text-charcoal space-y-2 md:space-y-3 leading-relaxed">
              <p className="text-xl md:text-2xl font-bold text-[#E8B4B8]">My Dearest Ria,</p>
              <p>
                From the moment you entered my life, everything has become so much brighter.
                I wanted to make this little space just for you, to remind you of how much you mean to me.
              </p>
              <p>
                Your smile is my favorite thing in the world, and I promise to spend my days trying to be the reason for it.
                Thank you for being you.
              </p>
              <p>
                I Love you the Most <span className="text-[#E8B4B8]">❤️</span>
              </p>
              <p className="pt-1 md:pt-2 text-right">
                Forever Yours, <br />
                <span className="text-[#E8B4B8]">Your Kshitij</span>
              </p>
            </div>
          </div>

          {/* Envelope Front Flap (Top) */}
          <div
            ref={envelopeFlapRef}
            className="absolute top-0 inset-x-0 h-[65%] z-30 origin-top drop-shadow-2xl"
            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          >
            <div
              className="w-full h-full bg-gradient-to-b from-[#E8B4B8] to-[#D8A4A8] border-b-[3px] border-[#D4AF37]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            ></div>
            {/* Wax Seal */}
            <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2 w-16 h-16 bg-gradient-to-br from-[#8B0000] to-[#5C0000] rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.4)] border border-[#4A0000] flex items-center justify-center cursor-pointer z-40">
              <div className="w-12 h-12 rounded-full border border-red-900/50 flex items-center justify-center opacity-80">
                <span className="text-2xl drop-shadow-md">❤️</span>
              </div>
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]"></div>
            </div>
          </div>

          {/* Envelope Flap Inside (Visible when opened) */}
          <div
            ref={envelopeFlapInsideRef}
            className="absolute top-0 inset-x-0 h-[65%] bg-gradient-to-t from-[#D9A3A7] to-[#C99397] z-25 origin-top border-t-[3px] border-[#D4AF37]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transform: "rotateX(180deg)",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          ></div>

          {/* Envelope Front (Bottom) */}
          <div
            ref={envelopeFrontRef}
            className="absolute inset-0 bg-gradient-to-tr from-[#E8B4B8] to-[#E0ACB0] z-20 pointer-events-none rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-t-[2px] border-[#D4AF37]/50"
            style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%, 100% 0, 50% 65%)" }}
          ></div>
        </div>

        <p className="absolute bottom-6 md:bottom-10 font-montserrat text-sm text-charcoal/50 tracking-widest uppercase z-0">
          Keep scrolling
        </p>
      </div>
    </section>
  );
}
