"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp01Icon,
  InstagramIcon,
  Linkedin01Icon,
  NewTwitterIcon,
} from "@hugeicons/core-free-icons";
import SafeImage from "@/components/ui/SafeImage";

export default function Footer() {
  const saveReturnScroll = () => {
    try {
      sessionStorage.setItem(
        "bytesencrypt:legal-return",
        JSON.stringify({
          path: window.location.pathname + window.location.search,
          scrollY: window.scrollY,
        })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#12151B] text-white border-t border-white/10 pt-12 pb-6">
      <SafeImage
        src="/services/training-network-lab.jpg"
        alt=""
        sizes="100vw"
        className="object-cover object-center opacity-40 select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0D0F14]/78 via-[#12151B]/75 to-[#14171F]/90"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-xs">
              Offensive security testing, cloud hardening, security-first
              software development, and live-lab training.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/bytesencrypt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="h-10 w-10 rounded-lg bg-[#0E2F6B] flex items-center justify-center text-slate-200 hover:bg-[#1F6FE5] hover:text-white transition-colors"
              >
                <HugeiconsIcon
                  icon={Linkedin01Icon}
                  size={16}
                  strokeWidth={1.6}
                />
              </a>
              <a
                href="https://x.com/Bytes_Encrypt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="h-10 w-10 rounded-lg bg-[#0E2F6B] flex items-center justify-center text-slate-200 hover:bg-[#1F6FE5] hover:text-white transition-colors"
              >
                <HugeiconsIcon
                  icon={NewTwitterIcon}
                  size={16}
                  strokeWidth={1.6}
                />
              </a>
              <a
                href="https://www.instagram.com/bytesencryptofficial?hvrq=Y2hqc205YzhhMmk="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-10 w-10 rounded-lg bg-[#0E2F6B] flex items-center justify-center text-slate-200 hover:bg-[#1F6FE5] hover:text-white transition-colors"
              >
                <HugeiconsIcon
                  icon={InstagramIcon}
                  size={16}
                  strokeWidth={1.6}
                />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm sm:text-base font-semibold text-white">Services</p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/services/cyber-security"
                  className="hover:text-white transition-colors"
                >
                  Cyber Security
                </Link>
              </li>
              <li>
                <Link
                  href="/software-development"
                  className="hover:text-white transition-colors"
                >
                  Software Development
                </Link>
              </li>
              <li>
                <Link
                  href="/training"
                  className="hover:text-white transition-colors"
                >
                  Training
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm sm:text-base font-semibold text-white">Cyber Security</p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/services/cyber-security#penetration-testing"
                  className="hover:text-white transition-colors"
                >
                  Penetration Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cyber-security#red-teaming"
                  className="hover:text-white transition-colors"
                >
                  Red Teaming
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cyber-security#cloud-security"
                  className="hover:text-white transition-colors"
                >
                  Cloud Security
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cyber-security#isms-iso-27001"
                  className="hover:text-white transition-colors"
                >
                  ISMS / ISO 27001
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm sm:text-base font-semibold text-white">Company</p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-white transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm sm:text-base font-semibold text-white">Direct Contact</p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="mailto:contact@bytesencrypt.com"
                  className="hover:text-white transition-colors"
                >
                  contact@bytesencrypt.com
                </a>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Request Assessment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-300">
          <p>&copy; 2026 Bytes Encrypt. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              onClick={saveReturnScroll}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy"
              onClick={saveReturnScroll}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="h-9 w-9 rounded-full border border-[#1F6FE5] flex items-center justify-center text-white hover:bg-[#1F6FE5] transition-colors cursor-pointer"
            >
              <HugeiconsIcon icon={ArrowUp01Icon} size={15} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
