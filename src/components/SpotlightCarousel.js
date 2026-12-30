"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";

gsap.registerPlugin(ScrollTrigger);

const CLIENT_REVIEWS = [
  {
    id: "incident-response",
    theme: "indigo",
    initial: "C",
    name: "Cybersecurity & Incident Response",
    location: "Incident Investigation • Architecture Review & VAPT",
    stars: 5,
    quote:
      "Through detailed incident investigation and root cause analysis, we identified critical security gaps and provided actionable recommendations. The architecture review and VAPT helped strengthen the client’s overall security posture.",
  },
  {
    id: "security-awareness",
    theme: "sky",
    initial: "S",
    name: "Security Awareness & Operations",
    location: "Phishing Simulation • Employee Security Training",
    stars: 5,
    quote:
      "The phishing simulation and security awareness training helped employees recognize real-world cyber threats, identify suspicious emails, and develop safer security practices across the organization.",
  },
  {
    id: "software-cloud",
    theme: "mint",
    initial: "S",
    name: "Software & Cloud Engineering",
    location: "Software Development • AWS Infrastructure & Deployment",
    stars: 5,
    quote:
      "From software development to building AWS infrastructure and deployment pipelines, we delivered scalable solutions designed for performance, reliability, and secure cloud operations.",
  },
  {
    id: "training-education",
    theme: "peach",
    initial: "C",
    name: "Cybersecurity Training & Education",
    location: "Engineering College • Practical Cybersecurity Training",
    stars: 5,
    quote:
      "The hands-on cybersecurity training provided students with practical insights into modern cyber threats, security practices, and real-world scenarios, helping bridge the gap between academic learning and industry requirements.",
  },
];

function StarRow({ count }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-4 w-4 text-amber-400 fill-amber-400"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.175 3.617a1 1 0 00.95.69h3.803c.969 0 1.371 1.24.588 1.81l-3.077 2.235a1 1 0 00-.364 1.118l1.175 3.617c.3.921-.755 1.688-1.538 1.118l-3.077-2.235a1 1 0 00-1.176 0l-3.077 2.235c-.783.57-1.838-.197-1.539-1.118l1.176-3.617a1 1 0 00-.364-1.118L2.533 9.044c-.783-.57-.38-1.81.588-1.81h3.803a1 1 0 00.95-.69l1.175-3.617z" />
        </svg>
      ))}
    </div>
  );
}

export default function SpotlightCarousel() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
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
      id="industries"
      className="bg-white py-20 sm:py-24 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header styled identically to ApproachSection */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] text-white text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
            Client Reviews
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
            What Our Clients Say
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
            Hear how engineering, operations, and training teams work with
            Bytes Encrypt across offensive testing, secure builds, and live labs.
          </p>
        </div>

        {/* 4-Column Review Cards with Pastel Surfaces & Colored GSAP Hover Fill */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {CLIENT_REVIEWS.map((review, idx) => (
            <PastelHoverCard
              key={review.id}
              theme={review.theme}
              index={idx}
              className="p-6 h-full"
            >
              {(palette) => (
                <>
                  <div>
                    <StarRow count={review.stars} />

                    <p className="mt-4 text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div>
                    <div className="mt-6 flex items-start gap-3">
                      <span
                        className={`h-10 w-10 rounded-full bg-gradient-to-br ${palette.hoverGrad} text-white group-hover:bg-none group-hover:bg-white group-hover:text-[#081C44] font-display text-sm font-bold flex items-center justify-center shrink-0 transition-all duration-300 shadow-xs`}
                      >
                        {review.initial}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#081C44] group-hover:text-white leading-snug transition-colors duration-300">
                          {review.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#435066] group-hover:text-white/80 leading-snug transition-colors duration-300">
                          {review.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </PastelHoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
