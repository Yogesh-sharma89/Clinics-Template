import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import { WhatsAppIcon } from "./Icons";

interface SlotConciergeProps {
  clinicData: ClinicConfig;
}

const CONCERNS = [
  "Tooth Pain / RCT",
  "Dental Implants",
  "Braces / Aligners",
  "Whitening / Cleaning",
  "Checkup",
];

const DAYS = ["Today", "Tomorrow", "This Weekend"];

const TIMES = ["Morning 10 AM – 1 PM", "Evening 5 PM – 8:30 PM"];

export function SlotConcierge({ clinicData }: SlotConciergeProps) {
  const [selectedConcern, setSelectedConcern] = useState(CONCERNS[0]);
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const [selectedTime, setSelectedTime] = useState(TIMES[1]);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldLoadMap) return;
    const node = mapContainerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const slotWhatsAppText = encodeURIComponent(
    `Hello ${clinicData.clinic} (${clinicData.area}), I would like to confirm an appointment slot:\n• Concern: ${selectedConcern}\n• Preferred Day: ${selectedDay}\n• Preferred Time: ${selectedTime}\nPlease confirm availability.`
  );
  const slotWhatsAppHref = `https://wa.me/918930554095?text=${slotWhatsAppText}`;

  const locationWhatsAppHref = `https://wa.me/918930554095?text=${encodeURIComponent(
    `Hello ${clinicData.clinic}, could you please share your clinic Google Maps pin for ${clinicData.area}?`
  )}`;

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinicData.mapQuery
  )}`;

  const embedMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinicData.mapQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="visit"
      className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="max-w-2xl">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89342] font-semibold">
          Direct Appointment Concierge
        </p>
        <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0E171A] leading-[1.06]">
          Reserve your zero-wait visit in{" "}
          <span className="italic font-normal text-[#0F3D3E]">10 seconds.</span>
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#0E171A]/70">
          Select your concern and preferred OPD window below. Your request opens
          directly with the reception desk at {clinicData.clinic}.
        </p>
      </div>

      {/* Top Card: Frosted Glass Interactive Concierge */}
      <div className="mt-10 glass-porcelain rounded-[28px] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-28px_rgba(14,23,26,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Interactive Selectors */}
          <div className="lg:col-span-8 space-y-7">
            {/* Step 1: Concern */}
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 font-semibold mb-3">
                01. Primary Concern
              </p>
              <div className="flex flex-wrap gap-2.5">
                {CONCERNS.map((concern) => {
                  const active = selectedConcern === concern;
                  return (
                    <button
                      key={concern}
                      type="button"
                      onClick={() => setSelectedConcern(concern)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 border ${
                        active
                          ? "bg-[#0F3D3E] text-[#FBF9F5] border-[#0F3D3E] shadow-[0_6px_18px_rgba(15,61,62,0.18)]"
                          : "bg-white/80 text-[#0E171A]/80 border-[#0E171A]/10 hover:border-[#0F3D3E]/40 hover:text-[#0F3D3E]"
                      }`}
                    >
                      {concern}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3: Day + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 font-semibold mb-3">
                  02. Preferred Day
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {DAYS.map((day) => {
                    const active = selectedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 border ${
                          active
                            ? "bg-[#0F3D3E] text-[#FBF9F5] border-[#0F3D3E] shadow-[0_6px_18px_rgba(15,61,62,0.18)]"
                            : "bg-white/80 text-[#0E171A]/80 border-[#0E171A]/10 hover:border-[#0F3D3E]/40 hover:text-[#0F3D3E]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 font-semibold mb-3">
                  03. OPD Session
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TIMES.map((time) => {
                    const active = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium tabular-nums transition-all duration-200 border ${
                          active
                            ? "bg-[#0F3D3E] text-[#FBF9F5] border-[#0F3D3E] shadow-[0_6px_18px_rgba(15,61,62,0.18)]"
                            : "bg-white/80 text-[#0E171A]/80 border-[#0E171A]/10 hover:border-[#0F3D3E]/40 hover:text-[#0F3D3E]"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Summary & Confirmation Actions */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-[#FBF9F5] border border-[#0E171A]/[0.08] p-5 sm:p-6">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold">
                Selected Request
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0E171A]/[0.07]">
                  <dt className="text-[#0E171A]/55">Concern</dt>
                  <dd className="font-medium text-[#0E171A] text-right">
                    {selectedConcern}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0E171A]/[0.07]">
                  <dt className="text-[#0E171A]/55">Day</dt>
                  <dd className="font-medium text-[#0E171A] text-right">
                    {selectedDay}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#0E171A]/55">Session</dt>
                  <dd className="font-medium text-[#0E171A] text-right tabular-nums">
                    {selectedTime}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={slotWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer w-full min-h-[48px] px-5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-[0_10px_24px_rgba(34,197,94,0.25)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Confirm Slot on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={`tel:+${clinicData.phone}`}
                className="w-full min-h-[46px] px-5 rounded-full border border-[#0E171A]/15 bg-white hover:border-[#0F3D3E] text-[#0E171A] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F3D3E]" />
                Call Reception
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Location & Live Interactive Google Map */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Clinic Address, OPD Timings, Direct Actions */}
        <div className="lg:col-span-5 glass-porcelain rounded-[28px] p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold">
                Clinic Sanctuary
              </p>
              <h3 className="mt-2 font-editorial text-3xl font-semibold tracking-[-0.02em] text-[#0E171A]">
                {clinicData.clinic}
              </h3>
              <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#0E171A]/75">
                <MapPin className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <span>{clinicData.address}</span>
              </p>
            </div>

            {/* Structured Morning & Evening OPD Schedule */}
            <div className="pt-5 border-t border-[#0E171A]/[0.08]">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#B89342]" />
                OPD Consultation Hours
              </div>
              <div className="mt-3.5 space-y-3 text-sm tabular-nums">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-3 border-b border-[#0E171A]/[0.06]">
                  <span className="font-medium text-[#0E171A]">Mon – Sat</span>
                  <span className="text-[#0E171A]/75">
                    10:00 AM – 2:00 PM &amp; 5:00 PM – 8:30 PM
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-medium text-[#0E171A]">Sunday</span>
                  <span className="text-[#0E171A]/75">
                    10:30 AM – 2:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Refined Location Actions */}
          <div className="mt-8 pt-6 border-t border-[#0E171A]/[0.08] grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2.5">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-full bg-[#0F3D3E] hover:bg-[#0B2E2F] text-[#FBF9F5] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              Get Directions
            </a>
            <a
              href={`tel:+${clinicData.phone}`}
              className="min-h-[44px] px-3.5 rounded-full border border-[#0E171A]/15 bg-white hover:border-[#0F3D3E] text-[#0E171A] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
              Call Clinic
            </a>
            <a
              href={locationWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 hover:bg-[#22C55E] hover:text-white text-[#15803D] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              WhatsApp Pin
            </a>
          </div>
        </div>

        {/* Right: Deferred Live Interactive Google Maps Iframe */}
        <div
          ref={mapContainerRef}
          className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] rounded-3xl overflow-hidden border border-[#0E171A]/[0.09] bg-[#ECE7DE] shadow-[0_24px_60px_-28px_rgba(14,23,26,0.14)]"
        >
          {shouldLoadMap ? (
            <iframe
              title={`${clinicData.clinic} Location Map`}
              src={embedMapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
            />
          ) : (
            <div className="w-full h-full min-h-[340px] sm:min-h-[400px] flex flex-col items-center justify-center bg-[#ECE7DE] text-[#0E171A]/55 p-6 text-center">
              <MapPin className="w-6 h-6 text-[#0F3D3E]/70 mb-2" />
              <p className="text-xs tracking-[0.14em] uppercase">
                Preparing Interactive Clinic Map…
              </p>
            </div>
          )}

          {/* Floating Glass Location Pill */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto max-w-[calc(100%-2rem)]">
            <div className="inline-flex items-center gap-2 glass-porcelain px-4 py-2 rounded-full shadow-[0_8px_24px_rgba(14,23,26,0.12)] max-w-full">
              <MapPin className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
              <span className="text-xs font-medium text-[#0E171A] truncate">
                {clinicData.clinic} • {clinicData.area}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
