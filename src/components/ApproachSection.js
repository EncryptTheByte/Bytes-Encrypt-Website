"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SafeImage from "@/components/ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

export default function ApproachSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Text entrance animation
      if (textContentRef.current) {
        gsap.from(textContentRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative bg-white py-16 sm:py-24 lg:py-28 mt-10 overflow-hidden scroll-mt-20"
    >
      {/* Mobile-only full-bleed background evolution visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 lg:hidden"
      >
        <SafeImage
          src="/evolution-timeline.jpg"
          fallbackSrc="/about-practice.jpg"
          alt=""
          sizes="100vw"
          className="object-cover object-center brightness-105 contrast-[1.04] saturate-105 select-none"
        />
      </div>

      {/* Smooth mobile white fade behind text, matching Our Approach */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/90 via-white/80 to-white/55 lg:hidden"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Evolution visual aligned with container / BytesEncrypt logo */}
          <div className="hidden lg:block lg:col-span-6 relative lg:scale-[1.08] lg:origin-left">
            <img
              src="/evolution-timeline.jpg"
              alt="Evolution of Computers (1970s–2020s+) and Evolution of Cyber Attacks"
              loading="lazy"
              className="w-full h-auto object-contain object-left mix-blend-multiply opacity-100 select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 78%, rgba(255,255,255,0.85) 95%, rgba(255,255,255,1) 100%), linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 8%, rgba(255,255,255,0) 92%, rgba(255,255,255,0.8) 100%)",
              }}
            />
          </div>

          {/* Right Side: Why Choose Us */}
          <div ref={textContentRef} className="lg:col-span-6">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] text-white text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
              Why Choose Us
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              We Think Like Attackers. We Build Security Like Experts.
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              As technology continues to evolve, cyber threats are becoming
              increasingly sophisticated, making traditional security measures no
              longer sufficient. At Bytes Encrypt, we combine offensive security
              expertise, engineering-driven solutions, and practical cybersecurity
              knowledge to help businesses identify vulnerabilities, strengthen
              their defences, and stay ahead of emerging threats while building
              a more secure digital future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}