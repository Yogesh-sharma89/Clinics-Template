import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import { LotusToothMonogram, WhatsAppIcon } from "./Icons";

interface NavbarProps {
  clinicData: ClinicConfig;
  conceptWhatsappUrl: string;
  clinicWhatsappUrl: string;
}

const NAV_LINKS = [
  { label: "Treatments", href: "#treatments" },
  { label: "The Experience", href: "#experience" },
  { label: "Specialist", href: "#specialist" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export function Navbar({
  clinicData,
  conceptWhatsappUrl,
  clinicWhatsappUrl,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Discreet Mobile Top Slim Preview Strip (scrolls naturally to preserve viewport room) */}
      <div className="md:hidden bg-[#0E171A] text-[#FBF9F5] border-b border-white/10">
        <a
          href={conceptWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-2 text-[11px] tracking-wide text-white/90 hover:text-white transition-colors"
        >
          <span className="truncate">
            Previewing bespoke concept for {clinicData.clinic}
          </span>
          <span className="shrink-0 text-[#D4B46A] font-medium inline-flex items-center gap-1">
            Launch in 48h <ArrowRight className="w-3 h-3" />
          </span>
        </a>
      </div>

      {/* Ultra-Minimal Frosted Navigation */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FBF9F5]/85 backdrop-blur-2xl border-b border-[#0E171A]/[0.07] shadow-[0_8px_30px_rgba(14,23,26,0.03)]"
            : "bg-[#FBF9F5]/65 backdrop-blur-xl border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Lotus-Tooth Monogram + Clinic Name + Area Micro-Subtitle */}
          <a
            href="#top"
            className="flex items-center gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] rounded-lg"
          >
            <LotusToothMonogram className="w-9 h-9 md:w-10 md:h-10 text-[#0F3D3E] shrink-0 transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="min-w-0">
              <span className="block font-editorial text-lg sm:text-xl md:text-[22px] font-semibold tracking-[-0.02em] leading-tight text-[#0E171A] truncate max-w-[210px] sm:max-w-[290px] lg:max-w-[320px]">
                {clinicData.clinic}
              </span>
              <span className="block text-[10px] tracking-[0.18em] uppercase text-[#0E171A]/55 truncate max-w-[210px] sm:max-w-[290px]">
                {clinicData.area}
              </span>
            </div>
          </a>

          {/* Center (Desktop): Airy Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#0E171A]/75"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline whitespace-nowrap shrink-0 hover:text-[#0F3D3E] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Single Refined Pill Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#visit"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0F3D3E] text-[#FBF9F5] text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 hover:bg-[#0B2E2F] transition-all duration-200 shadow-[0_6px_20px_rgba(15,61,62,0.16)]"
            >
              Book Consultation
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#0E171A]/12 bg-white/75 text-[#0E171A] hover:border-[#0F3D3E]/30 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Minimalist Menu Drawer (48px+ touch targets) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-[#0E171A]/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#FBF9F5] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#0E171A]/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <LotusToothMonogram className="w-8 h-8 text-[#0F3D3E] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-editorial text-lg font-semibold text-[#0E171A] truncate">
                      {clinicData.clinic}
                    </p>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#0E171A]/55 truncate">
                      {clinicData.area}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-12 h-12 rounded-full border border-[#0E171A]/12 flex items-center justify-center text-[#0E171A] hover:bg-[#0E171A]/5 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#0E171A]/[0.06]">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[54px] flex items-center justify-between font-editorial text-2xl text-[#0E171A] hover:text-[#0F3D3E] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#B89342]" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-8 mt-6 border-t border-[#0E171A]/10 space-y-3">
              <a
                href={clinicWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[50px] rounded-full bg-[#22C55E] text-white font-medium text-sm flex items-center justify-center gap-2.5 shadow-sm hover:bg-[#16A34A] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Book on WhatsApp
              </a>
              <a
                href={`tel:+${clinicData.phone}`}
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[50px] rounded-full border border-[#0E171A]/15 bg-white text-[#0E171A] font-medium text-sm flex items-center justify-center gap-2.5 hover:border-[#0F3D3E] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F3D3E]" />
                Call {clinicData.displayPhone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
