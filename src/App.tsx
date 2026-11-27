import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Phone,
} from "lucide-react";
import { getClinicConfig } from "./data/clinics";
import type { ClinicConfig } from "./data/clinics";
import { SIGNATURE_TREATMENTS } from "./data/treatments";
import type { TreatmentItem } from "./data/treatments";
import {
  GoldStars,
  GoogleGLogo,
  LotusToothMonogram,
  WhatsAppIcon,
} from "./components/Icons";
import { Navbar } from "./components/Navbar";
import { SmileSlider } from "./components/SmileSlider";
import { applyClientSeo } from "./utils/seo";

// Code-split below-the-fold & on-demand modules so initial hero paint stays ultra-fast
const TreatmentDrawer = lazy(() =>
  import("./components/TreatmentDrawer").then((m) => ({
    default: m.TreatmentDrawer,
  }))
);
const SlotConcierge = lazy(() =>
  import("./components/SlotConcierge").then((m) => ({
    default: m.SlotConcierge,
  }))
);
const FaqAccordion = lazy(() =>
  import("./components/FaqAccordion").then((m) => ({
    default: m.FaqAccordion,
  }))
);
const ClinicConciergeChat = lazy(() =>
  import("./components/ClinicConciergeChat").then((m) => ({
    default: m.ClinicConciergeChat,
  }))
);
const PatientStoriesCarousel = lazy(() =>
  import("./components/PatientStoriesCarousel").then((m) => ({
    default: m.PatientStoriesCarousel,
  }))
);

// Toggle to true whenever you want to display the AI Dental Concierge chat widget on the UI
const SHOW_CONCIERGE_CHAT = false;

const DOCTOR_PORTRAIT_URL =
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80&fm=webp";

const HYGIENE_PILLARS = [
  {
    index: "01.",
    title: "7-Step Class-B Autoclave",
    description:
      "Hospital-grade European vacuum sterilization with sealed sterile pouches opened chairside in front of you.",
  },
  {
    index: "02.",
    title: "3D Intraoral Scanner",
    description:
      "Zero messy impression trays—instant high-definition chairside diagnostics and visual treatment walkthroughs.",
  },
  {
    index: "03.",
    title: "Written Fee Transparency",
    description:
      "Exact treatment roadmap, material warranty details, and full cost breakdown shared clearly before beginning.",
  },
  {
    index: "04.",
    title: "0% EMI & Panel Support",
    description:
      "Flexible zero-interest monthly installments along with dedicated ECHS/CGHS documentation assistance.",
  },
];

function getDoctorInitials(doctorName: string): string {
  const cleaned = doctorName
    .replace(/Dr\.?\s*/gi, "")
    .replace(/\(Prof\)\s*/gi, "")
    .replace(/,?\s*(MDS|BDS|AIIMS).*$/i, "")
    .split("&")[0]
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DR";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function App() {
  const [clinicData, setClinicData] = useState<ClinicConfig>(() =>
    getClinicConfig()
  );
  const [activeTreatment, setActiveTreatment] = useState<TreatmentItem | null>(
    null
  );
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [doctorImgError, setDoctorImgError] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const yearsCounterRef = useRef<HTMLSpanElement | null>(null);
  const smilesCounterRef = useRef<HTMLSpanElement | null>(null);
  const ratingCounterRef = useRef<HTMLSpanElement | null>(null);

  // Sync clinic config on history navigation
  useEffect(() => {
    const syncClinic = () => setClinicData(getClinicConfig());
    window.addEventListener("popstate", syncClinic);
    return () => window.removeEventListener("popstate", syncClinic);
  }, []);

  // Dynamically sync full SEO metadata, OpenGraph, Twitter Card, canonical URL, and Schema.org JSON-LD
  useEffect(() => {
    applyClientSeo(clinicData);
  }, [clinicData]);

  // Derived WhatsApp URLs (routed to active WhatsApp number 918930554095)
  const clinicWhatsappUrl = useMemo(
    () =>
      `https://wa.me/918930554095?text=${encodeURIComponent(
        `Hello ${clinicData.clinic}, I would like to book a dental consultation at your ${clinicData.area} clinic.`
      )}`,
    [clinicData.clinic, clinicData.area]
  );

  const doctorDeskWhatsappUrl = useMemo(
    () =>
      `https://wa.me/918930554095?text=${encodeURIComponent(
        `Hello ${clinicData.doctor}'s desk at ${clinicData.clinic}, I would like to schedule a consultation in ${clinicData.area}.`
      )}`,
    [clinicData.doctor, clinicData.clinic, clinicData.area]
  );

  const doctorInitials = useMemo(
    () => getDoctorInitials(clinicData.doctor),
    [clinicData.doctor]
  );

  // Fluid GSAP Motion & ScrollTrigger Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 1. Editorial Hero Curtain Reveal (line-by-line upward mask)
      gsap.from(".hero-line", {
        yPercent: 105,
        duration: 1.0,
        ease: "power4.out",
        stagger: 0.11,
        clearProps: "transform",
      });

      // 2. Hero Staggered Fade-Up (subheadline, dual CTAs, metrics)
      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.16,
        clearProps: "transform,opacity",
      });

      // 3 & 4. Desktop-only Scroll-Scrubbed Parallax (keeps mobile scroll crisp with zero overlap)
      mm.add("(min-width: 1024px)", () => {
        gsap.to(".hero-parallax-stage", {
          y: -35,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".doctor-parallax-frame", {
          y: -35,
          ease: "none",
          scrollTrigger: {
            trigger: "#specialist",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // 5. Staggered Grid Reveals across Treatments, Clinical Standards, Reviews & FAQ
      gsap.from(".treatment-card", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.09,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#treatments-grid",
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".hygiene-pillar", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.09,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#hygiene-grid",
          start: "top 90%",
          once: true,
        },
      });

      // Desktop-only review grid stagger (avoids animating display:none cards on mobile)
      mm.add("(min-width: 768px)", () => {
        gsap.from(".review-card", {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.09,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#reviews-grid",
            start: "top 90%",
            once: true,
          },
        });
      });

      // 6. Smooth Numeric Count-Up on Clinical Stats
      const yearsState = { val: 0 };
      gsap.to(yearsState, {
        val: 15,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#hero-metrics",
          start: "top 95%",
          once: true,
        },
        onUpdate: () => {
          if (yearsCounterRef.current) {
            yearsCounterRef.current.textContent = `${Math.round(
              yearsState.val
            )}+`;
          }
        },
      });

      const smilesState = { val: 0 };
      gsap.to(smilesState, {
        val: 12400,
        duration: 1.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#hero-metrics",
          start: "top 95%",
          once: true,
        },
        onUpdate: () => {
          if (smilesCounterRef.current) {
            smilesCounterRef.current.textContent = `${Math.round(
              smilesState.val
            ).toLocaleString("en-IN")}+`;
          }
        },
      });

      const parsedRating = parseFloat(clinicData.rating) || 4.9;
      const ratingState = { val: 3.8 };
      gsap.to(ratingState, {
        val: parsedRating,
        duration: 1.35,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#reviews",
          start: "top 90%",
          once: true,
        },
        onUpdate: () => {
          if (ratingCounterRef.current) {
            ratingCounterRef.current.textContent = ratingState.val.toFixed(1);
          }
        },
      });
    }, rootRef);

    // Refresh triggers after web fonts settle or lazy sections change document height
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    let resizeTimer: number | undefined;
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && rootRef.current) {
      resizeObserver = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      });
      resizeObserver.observe(rootRef.current);
    }

    return () => {
      window.clearTimeout(resizeTimer);
      resizeObserver?.disconnect();
      mm.revert();
      ctx.revert();
    };
  }, [clinicData.rating]);

  // Keep ScrollTrigger offsets accurate when reviews expand/collapse
  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [showAllReviews]);

  const displayedDesktopReviews = showAllReviews
    ? clinicData.reviews
    : clinicData.reviews.slice(0, 6);

  return (
    <div
      ref={rootRef}
      id="top"
      className="min-h-screen bg-[#FBF9F5] text-[#0E171A] overflow-x-clip"
    >
      {/* SECTION 1: Ultra-Minimal Frosted Navigation */}
      <Navbar
        clinicData={clinicData}
        clinicWhatsappUrl={clinicWhatsappUrl}
      />

      <main>
        {/* SECTION 2: Editorial Hero Sanctuary (Asymmetric 12-Column Grid) */}
        <section
          id="hero-section"
          className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
        >
          {/* Whisper-subtle atmospheric silk radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 w-[540px] h-[540px] rounded-full opacity-40 blur-3xl -z-10"
            style={{
              background:
                "radial-gradient(circle, rgba(184,147,66,0.12) 0%, rgba(15,61,62,0.06) 45%, transparent 72%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
            {/* Left (7 Columns): Editorial Copy + Dual Action + Hairline Metrics */}
            <div className="lg:col-span-7">
              {/* Display H1 with Masked Line-by-Line Curtain Reveal */}
              <h1 className="font-editorial text-[42px] sm:text-[54px] lg:text-[60px] xl:text-[68px] font-semibold tracking-[-0.03em] leading-[1.03] text-[#0E171A]">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">
                    Precision, painless dentistry
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">
                    crafted for your{" "}
                    <em className="italic font-normal text-[#0F3D3E] decoration-[#B89342]/45 underline decoration-1 underline-offset-[10px]">
                      natural smile.
                    </em>
                  </span>
                </span>
              </h1>

              {/* Subheadline */}
              <p className="hero-fade mt-6 text-[16px] sm:text-[17px] leading-[1.68] text-[#0E171A]/70 max-w-[56ch]">
                Single-sitting microscopic root canals, Swiss dental implants,
                and invisible aligners—delivered in a calm, zero-wait clinical
                sanctuary.
              </p>

              {/* Primary Dual Action Row */}
              <div className="hero-fade mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={clinicWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer min-h-[52px] px-7 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2.5 transition-all duration-200 shadow-[0_14px_32px_-8px_rgba(34,197,94,0.42)] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>

                <a
                  href={`tel:+${clinicData.phone}`}
                  className="min-h-[52px] px-7 rounded-full border border-[#0E171A]/15 bg-white/75 hover:bg-white hover:border-[#0F3D3E] text-[#0E171A] text-[14px] font-medium inline-flex items-center justify-center gap-2.5 transition-all duration-200 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0F3D3E] shrink-0" />
                  <span>Call {clinicData.displayPhone}</span>
                </a>
              </div>

              {/* Minimal Hairline Metric Strip */}
              <div
                id="hero-metrics"
                className="hero-fade mt-12 pt-7 border-t border-[#0E171A]/[0.09] grid grid-cols-3 gap-4 sm:gap-8"
              >
                <div>
                  <span
                    ref={yearsCounterRef}
                    className="block font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0F3D3E] tabular-nums"
                  >
                    15+
                  </span>
                  <span className="mt-1 block text-[11px] sm:text-xs text-[#0E171A]/60 leading-snug">
                    Years Clinical Excellence
                  </span>
                </div>

                <div className="border-l border-[#0E171A]/[0.08] pl-4 sm:pl-6">
                  <span
                    ref={smilesCounterRef}
                    className="block font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0F3D3E] tabular-nums"
                  >
                    12,400+
                  </span>
                  <span className="mt-1 block text-[11px] sm:text-xs text-[#0E171A]/60 leading-snug">
                    Restored Smiles
                  </span>
                </div>

                <div className="border-l border-[#0E171A]/[0.08] pl-4 sm:pl-6">
                  <span className="block font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#B89342] tabular-nums">
                    100%
                  </span>
                  <span className="mt-1 block text-[11px] sm:text-xs text-[#0E171A]/60 leading-snug">
                    Pain-Free Protocol
                  </span>
                </div>
              </div>
            </div>

            {/* Right (5 Columns): Interactive 3D-Tilt Glass Stage + Smile Slider + Accreditation Ticker */}
            <div className="lg:col-span-5">
              <SmileSlider />
            </div>
          </div>
        </section>

        {/* SECTION 3: Signature Treatments (Swiss Hairline Grid + Slide-Over Drawer) */}
        <section
          id="treatments"
          className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89342] font-semibold">
                Clinical Craftsmanship
              </p>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0E171A] leading-[1.06]">
                Signature treatments designed around{" "}
                <span className="italic font-normal text-[#0F3D3E]">
                  calm precision.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#0E171A]/65 max-w-sm leading-relaxed">
              Select any discipline to explore our step-by-step patient comfort
              protocol, expected chair time, and direct consultation options.
            </p>
          </div>

          {/* Swiss 1px Hairline Architectural Grid */}
          <div
            id="treatments-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200/70 rounded-3xl overflow-hidden border border-stone-200/70"
          >
            {SIGNATURE_TREATMENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTreatment(item)}
                className="treatment-card group text-left bg-[#FBF9F5] hover:bg-white p-7 sm:p-8 lg:p-9 flex flex-col justify-between min-h-[250px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F3D3E]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] tracking-[0.18em] uppercase font-semibold text-[#B89342] tabular-nums">
                      {item.index} /
                    </span>
                    <span className="text-[11px] tracking-[0.14em] uppercase text-[#0F3D3E]/75 font-medium">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial text-[26px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#0E171A] group-hover:text-[#0F3D3E] transition-colors leading-[1.15]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-relaxed text-[#0E171A]/68">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#0E171A]/[0.06] flex items-center justify-between text-[12px] font-medium text-[#0F3D3E]">
                  <span className="tracking-[0.04em]">
                    Explore Comfort Protocol
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#0E171A]/10 group-hover:border-[#0F3D3E] group-hover:bg-[#0F3D3E] group-hover:text-white flex items-center justify-center transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 4: Dark Editorial Contrast Band — The Clinical Standard & Specialist Spotlight */}
        <section className="bg-[#0E171A] text-[#FBF9F5] relative overflow-hidden">
          {/* Top Hairline Gold Accent */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B89342]/45 to-transparent" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 md:py-28">
            {/* TOP HALF: 4-Column Hairline Hygiene Pillars */}
            <div id="experience" className="scroll-mt-24">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#D4B46A] font-semibold">
                    The Clinical Standard
                  </p>
                  <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                    Swiss-grade hygiene meets{" "}
                    <span className="italic font-normal text-[#D4B46A]">
                      unhurried transparency.
                    </span>
                  </h2>
                </div>
                <p className="text-sm text-white/65 max-w-sm leading-relaxed tracking-[0.01em]">
                  Every instrument, diagnostic image, and treatment plan at{" "}
                  {clinicData.clinic} follows auditable hospital sterilization
                  benchmarks.
                </p>
              </div>

              <div
                id="hygiene-grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border-t border-b border-white/12"
              >
                {HYGIENE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="hygiene-pillar bg-[#0E171A] py-8 px-1 sm:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-editorial text-3xl italic text-[#D4B46A] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="mt-4 font-sans text-[16px] font-semibold tracking-[0.01em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-white/65 tracking-[0.01em]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM HALF: Editorial Doctor Portrait & Philosophy */}
            <div
              id="specialist"
              className="scroll-mt-24 mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Left: Doctor Portrait in Warm Brass Hairline Frame with Parallax */}
              <div className="lg:col-span-5">
                <div className="doctor-parallax-frame relative max-w-md mx-auto lg:mx-0">
                  <div className="p-3 rounded-[28px] border border-[#B89342]/45 bg-white/[0.03]">
                    <div className="relative aspect-[4/4.8] rounded-[20px] overflow-hidden bg-[#162428]">
                      {!doctorImgError ? (
                        <img
                          src={DOCTOR_PORTRAIT_URL}
                          alt={`${clinicData.doctor} at ${clinicData.clinic}`}
                          width={800}
                          height={960}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setDoctorImgError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#16272B] to-[#0E171A] p-8 text-center">
                          <div className="w-24 h-24 rounded-full border border-[#B89342]/50 flex items-center justify-center font-editorial text-4xl text-[#D4B46A]">
                            {doctorInitials}
                          </div>
                          <p className="mt-5 font-editorial text-2xl text-white">
                            {clinicData.doctor}
                          </p>
                          <p className="mt-1 text-xs tracking-[0.16em] uppercase text-white/55">
                            {clinicData.area}
                          </p>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E171A]/80 via-[#0E171A]/25 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-white/85">
                        <span>Lead Clinical Desk</span>
                        <span className="text-[#D4B46A]">
                          {clinicData.area}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Doctor Credentials, Conservative Philosophy Quote & Direct Actions */}
              <div className="lg:col-span-7">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#D4B46A] font-semibold">
                  Lead Specialist Spotlight
                </p>

                <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                  {clinicData.doctor}
                </h2>

                <p className="mt-3 text-[12px] tracking-[0.16em] uppercase text-white/65">
                  {clinicData.specialtyBadge}
                </p>

                <div className="mt-8 pt-8 border-t border-white/12">
                  <blockquote className="font-editorial italic text-2xl sm:text-[30px] leading-[1.35] text-white/95 font-normal">
                    “True clinical luxury is ethical restraint—preserving every
                    millimeter of healthy natural tooth structure, explaining
                    every X-ray without rush, and ensuring you never feel pain
                    in the chair.”
                  </blockquote>
                  <p className="mt-5 text-[15px] leading-relaxed text-white/65 max-w-[60ch] tracking-[0.01em]">
                    At {clinicData.clinic}, consultations are scheduled with
                    dedicated one-on-one diagnostic time so your treatment
                    roadmap is tailored to lifelong comfort rather than hasty
                    volume.
                  </p>
                </div>

                {/* Dual Doctor's Desk Actions */}
                <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href={doctorDeskWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer min-h-[50px] px-7 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_12px_28px_rgba(34,197,94,0.28)] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Doctor&apos;s Desk</span>
                  </a>

                  <a
                    href={`tel:+${clinicData.phone}`}
                    className="min-h-[50px] px-7 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 hover:border-white/40 text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D4B46A] shrink-0" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PATIENT SUCCESS STORIES: Candid Editorial Documentary Reel Carousel */}
        <Suspense
          fallback={
            <section
              id="stories"
              className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto min-h-[540px]"
              aria-hidden="true"
            />
          }
        >
          <PatientStoriesCarousel clinicData={clinicData} />
        </Suspense>

        {/* Hairline Section Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-px bg-[#0E171A]/[0.08]" />
        </div>

        {/* SECTION 5: Verified Google Reviews Showcase */}
        <section
          id="reviews"
          className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
        >
          {/* Editorial Reviews Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0E171A]/[0.08]">
            <div>
              <div className="inline-flex items-center gap-3">
                <GoogleGLogo className="w-6 h-6 shrink-0" />
                <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E171A] tabular-nums">
                  <span ref={ratingCounterRef}>{clinicData.rating}</span>
                  <span className="text-[#B89342] ml-1">★</span>
                </span>
                <span className="text-sm font-semibold text-[#0F3D3E]">
                  Excellent
                </span>
                <span className="text-[#0E171A]/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs tracking-[0.14em] uppercase text-[#0E171A]/60 tabular-nums">
                  {clinicData.reviewCount} Verified Google Reviews
                </span>
              </div>

              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0E171A] leading-[1.08]">
                Verified Patient Stories from{" "}
                <span className="italic font-normal text-[#0F3D3E]">
                  {clinicData.area}
                </span>
              </h2>
            </div>

            <div className="text-xs tracking-[0.16em] uppercase text-[#0E171A]/55 md:text-right">
              Real patient feedback • {clinicData.clinic}
            </div>
          </div>

          {/* Desktop 3-Column Architectural Grid */}
          <div
            id="reviews-grid"
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
          >
            {displayedDesktopReviews.map((review) => (
              <article
                key={`${review.name}-${review.treatment}`}
                className="review-card glass-porcelain rounded-3xl p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <GoldStars count={review.rating} className="w-3.5 h-3.5" />
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F3D3E]">
                      <BadgeCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                      Verified Google
                    </span>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-[1.7] text-[#0E171A]/80">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#0E171A]/[0.07] flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-[#0E171A] truncate">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#B89342] font-medium truncate">
                      {review.treatment}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#0E171A]/45 whitespace-nowrap shrink-0">
                    {review.time}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop View All Reviews Toggle */}
          {clinicData.reviews.length > 6 && (
            <div className="hidden md:flex justify-center mt-10">
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="min-h-[46px] px-7 rounded-full border border-[#0E171A]/15 bg-white/80 hover:border-[#0F3D3E] hover:text-[#0F3D3E] text-sm font-medium text-[#0E171A] inline-flex items-center gap-2 transition-colors"
              >
                {showAllReviews ? (
                  <>
                    Show Fewer Reviews
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    View All {clinicData.reviews.length} Verified Reviews
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* Mobile Horizontal Touch-Snap Slider (< 768px) */}
          <div className="md:hidden mt-8">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-4 px-4">
              {clinicData.reviews.map((review) => (
                <article
                  key={`mobile-${review.name}-${review.treatment}`}
                  className="snap-center shrink-0 w-[85vw] max-w-[340px] glass-porcelain rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <GoldStars count={review.rating} className="w-3.5 h-3.5" />
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F3D3E]">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                        Google Verified
                      </span>
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.68] text-[#0E171A]/80">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#0E171A]/[0.07] flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-[#0E171A] truncate">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#B89342] font-medium truncate">
                        {review.treatment}
                      </p>
                    </div>
                    <span className="text-[11px] text-[#0E171A]/45 whitespace-nowrap">
                      {review.time}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-center text-[11px] tracking-[0.16em] uppercase text-[#0E171A]/45 mt-1">
              Swipe to read all {clinicData.reviews.length} stories →
            </p>
          </div>
        </section>

        {/* Hairline Section Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-px bg-[#0E171A]/[0.08]" />
        </div>

        {/* PATIENT GUIDANCE: FAQ Accordion with Bespoke Line-Art Icons */}
        <Suspense
          fallback={
            <section
              id="faq"
              className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto min-h-[520px]"
              aria-hidden="true"
            />
          }
        >
          <FaqAccordion
            clinicData={clinicData}
            clinicWhatsappUrl={clinicWhatsappUrl}
          />
        </Suspense>

        {/* Hairline Section Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-px bg-[#0E171A]/[0.08]" />
        </div>

        {/* SECTION 6: 10-Second Slot Concierge & Live Interactive Google Map */}
        <Suspense
          fallback={
            <section
              id="visit"
              className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto min-h-[620px]"
              aria-hidden="true"
            />
          }
        >
          <SlotConcierge clinicData={clinicData} />
        </Suspense>
      </main>

      {/* SECTION 7: Minimalist Editorial Footer */}
      <footer className="border-t border-[#0E171A]/[0.08] bg-[#F6F3EC] pt-14 pb-28 md:pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#0E171A]/[0.08]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <LotusToothMonogram className="w-9 h-9 text-[#0F3D3E] shrink-0" />
                <div>
                  <p className="font-editorial text-2xl font-semibold tracking-[-0.02em] text-[#0E171A]">
                    {clinicData.clinic}
                  </p>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#0E171A]/55">
                    {clinicData.area}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#0E171A]/65 leading-relaxed max-w-sm">
                {clinicData.address}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold">
                Explore
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#0E171A]/75">
                <li>
                  <a
                    href="#treatments"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Treatments
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Hygiene Standard
                  </a>
                </li>
                <li>
                  <a
                    href="#specialist"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Lead Specialist
                  </a>
                </li>
                <li>
                  <a
                    href="#stories"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Success Stories
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Patient Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Patient FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#visit"
                    className="hover:text-[#0F3D3E] transition-colors"
                  >
                    Book a Slot
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold">
                Urgent Toothache Desk
              </p>
              <a
                href={`tel:+${clinicData.phone}`}
                className="mt-3 block font-editorial text-2xl font-semibold text-[#0F3D3E] hover:opacity-80 transition-opacity tabular-nums"
              >
                {clinicData.displayPhone}
              </a>
              <p className="mt-1.5 text-xs text-[#0E171A]/60">
                Same-day emergency slots prioritized for acute pain &amp;
                trauma.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#0E171A]/50">
            <p>
              © {new Date().getFullYear()} {clinicData.clinic}. All rights
              reserved.
            </p>
            <p className="tabular-nums">
              {clinicData.doctor} • {clinicData.area}
            </p>
          </div>
        </div>
      </footer>

      {/* MOBILE THUMB-ZONE ACTION BAR (Fixed Bottom, md:hidden, 48px tap targets) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-[#FBF9F5]/90 backdrop-blur-2xl border-t border-[#0E171A]/[0.09] shadow-[0_-10px_30px_rgba(14,23,26,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={`tel:+${clinicData.phone}`}
            className="h-12 rounded-full bg-[#0F3D3E] active:scale-[0.98] text-[#FBF9F5] text-sm font-medium inline-flex items-center justify-center gap-2 transition-transform shadow-sm"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call Now</span>
          </a>
          <a
            href={clinicWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 rounded-full bg-[#22C55E] active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-transform shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* TREATMENT PROTOCOL SLIDE-OVER DRAWER */}
      {activeTreatment && (
        <Suspense fallback={null}>
          <TreatmentDrawer
            treatment={activeTreatment}
            clinicData={clinicData}
            onClose={() => setActiveTreatment(null)}
          />
        </Suspense>
      )}

      {/* GLASSMORPHIC MULTILINGUAL DENTAL CONCIERGE WIDGET (hidden on UI while code remains preserved) */}
      {SHOW_CONCIERGE_CHAT && (
        <Suspense fallback={null}>
          <ClinicConciergeChat clinicData={clinicData} />
        </Suspense>
      )}
    </div>
  );
}
