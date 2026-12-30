"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";
import SafeImage from "@/components/ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

const HOW_WE_WORK_STEPS = [
  {
    step: "01",
    theme: "indigo",
    title: "Discover & Understand",
    description:
      "We understand your business environment, technology landscape and security requirements to identify potential vulnerabilities and areas of risk.",
  },
  {
    step: "02",
    theme: "sky",
    title: "Assess & Analyse",
    description:
      "We conduct comprehensive security assessments, penetration testing and risk evaluations to uncover weaknesses and determine their potential business impact.",
  },
  {
    step: "03",
    theme: "mint",
    title: "Protect & Secure",
    description:
      "We recommend practical security controls and remediation strategies to strengthen applications, infrastructure, cloud environments and business processes.",
  },
  {
    step: "04",
    theme: "peach",
    title: "Monitor & Improve",
    description:
      "We help organisations improve their security posture through continuous assessment, security awareness and proactive risk management.",
  },
  {
    step: "05",
    theme: "lilac",
    title: "Build Long-Term Resilience",
    description:
      "We work towards creating a security-conscious culture and resilient digital environment that can adapt to evolving cyber threats.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);
  const stepsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (textContentRef.current) {
        gsap.from(textContentRef.current.children, {
          y: 16,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }

      if (stepsRef.current) {
        gsap.from(stepsRef.current.children, {
          y: 14,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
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
      id="about"
      className="relative bg-white pb-20 mt-10 sm:pb-24 pt-10 scroll-mt-20"
    >
      {/* Container aligned with Navbar logo (left) and Contact button (right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F8FAFE] px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 shadow-[0_24px_65px_-20px_rgba(8,28,68,0.1)]">
          {/* Contained blended background image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <SafeImage
              src="/approach-bg.jpg"
              fallbackSrc="/about-practice.jpg"
              alt=""
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center opacity-50 saturate-105 contrast-[1.03] select-none"
            />
          </div>

          {/* Soft gradient blend for crisp text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-white/88 via-white/72 to-white/60"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Heading, Overview & Our Commitment */}
            <div ref={textContentRef} className="lg:col-span-5">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] text-white text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
                Our Approach
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                Identify. Protect. Strengthen.
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#3D4B63] leading-relaxed">
                At Bytes Encrypt, we believe effective cybersecurity starts with
                understanding your business, identifying potential risks and
                building security into every layer of your digital environment.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#3D4B63] leading-relaxed">
                Our approach combines technical expertise, proactive security
                assessments and practical solutions to help organisations stay
                ahead of evolving cyber threats. From applications and cloud
                infrastructure to people and processes, we focus on strengthening
                security while enabling business growth.
              </p>

              {/* Our Commitment */}
              <PastelHoverCard
                theme="teal"
                index={0}
                as="div"
                className="mt-7 p-5 sm:p-6 shadow-xs"
              >
                {(palette) => (
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                      Our Commitment
                    </h3>
                    <p
                      className={`mt-1.5 font-display text-sm sm:text-base font-bold ${palette.categoryClass} group-hover:text-white transition-colors duration-300`}
                    >
                      Security Beyond Compliance. Protection Beyond Boundaries.
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                      We go beyond identifying security gaps. We help
                      businesses understand their risks, make informed security
                      decisions and build lasting digital trust.
                    </p>
                  </div>
                )}
              </PastelHoverCard>

              <div className="mt-7">
                <Link
                  href="/services/cyber-security"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0B4FF0] hover:text-[#083EC2] transition-colors"
                >
                  <span>Explore Full Capabilities</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </div>

            {/* Right Column: How We Work (01–05) */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#081C44] mb-5">
                How We Work
              </h3>

              <div ref={stepsRef} className="space-y-3.5">
                {HOW_WE_WORK_STEPS.map((item, index) => (
                  <PastelHoverCard
                    key={item.step}
                    theme={item.theme}
                    index={index}
                    as="div"
                    className="p-4 sm:p-5 shadow-xs"
                  >
                    {(palette) => (
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`font-display text-xs font-extrabold text-white bg-gradient-to-br ${palette.hoverGrad} group-hover:bg-none group-hover:bg-white group-hover:text-[#081C44] rounded-md px-2.5 py-1 shrink-0 mt-0.5 transition-all duration-300 shadow-xs`}
                        >
                          {item.step}
                        </span>
                        <div>
                          <h4 className="font-display text-sm sm:text-base font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                            {item.step}. {item.title}
                          </h4>
                          <p className="mt-1 text-xs sm:text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </PastelHoverCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
