import React, { useEffect } from "react";
import { CheckCircle2, Clock, Phone, ShieldCheck, X } from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import type { TreatmentItem } from "../data/treatments";
import { WhatsAppIcon } from "./Icons";

interface TreatmentDrawerProps {
  treatment: TreatmentItem | null;
  clinicData: ClinicConfig;
  onClose: () => void;
}

export function TreatmentDrawer({
  treatment,
  clinicData,
  onClose,
}: TreatmentDrawerProps) {
  useEffect(() => {
    if (!treatment) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [treatment, onClose]);

  if (!treatment) return null;

  const waMessage = encodeURIComponent(
    `Hi ${clinicData.clinic}, I would like to book a consultation for ${treatment.title} at your ${clinicData.area} clinic.`
  );
  const waHref = `https://wa.me/918930554095?text=${waMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-treatment-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0E171A]/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xl bg-[#FBF9F5] h-full shadow-2xl border-l border-[#0E171A]/10 flex flex-col">
        {/* Sticky Drawer Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#0E171A]/[0.08] flex items-center justify-between gap-4 bg-[#FBF9F5]/95 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#B89342] font-semibold tabular-nums">
              {treatment.index}
            </span>
            <span className="text-[#0E171A]/25" aria-hidden="true">
              /
            </span>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/60 truncate">
              Clinical Protocol
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close treatment details"
            className="w-11 h-11 rounded-full border border-[#0E171A]/12 flex items-center justify-center text-[#0E171A] hover:bg-[#0E171A]/5 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-8">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0F3D3E] font-medium">
              {treatment.highlight}
            </p>
            <h3
              id="drawer-treatment-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0E171A] leading-[1.1]"
            >
              {treatment.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#0E171A]/75">
              {treatment.overview}
            </p>
          </div>

          {/* Hairline Clinical Parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0E171A]/[0.08] rounded-2xl overflow-hidden border border-[#0E171A]/[0.08]">
            <div className="bg-[#FBF9F5] p-4">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#0E171A]/55">
                <Clock className="w-3.5 h-3.5 text-[#B89342]" />
                Chair Time
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#0E171A] tabular-nums">
                {treatment.duration}
              </p>
            </div>
            <div className="bg-[#FBF9F5] p-4">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#0E171A]/55">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B89342]" />
                Clinical Assurance
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#0E171A]">
                {treatment.assurance}
              </p>
            </div>
          </div>

          {/* Comfort Protocol Callout */}
          <div className="rounded-2xl bg-white/80 border border-[#0E171A]/[0.07] p-5">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold">
              Pain-Free Comfort Standard
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0E171A]">
              {treatment.comfortProtocol}
            </p>
          </div>

          {/* Step-by-Step Patient Journey */}
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 font-medium mb-4">
              Step-by-Step Patient Comfort Journey
            </p>
            <ol className="space-y-5">
              {treatment.steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex gap-4 pb-5 border-b border-[#0E171A]/[0.07] last:border-b-0 last:pb-0"
                >
                  <span className="font-editorial text-2xl italic text-[#B89342] leading-none pt-0.5 shrink-0 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#0E171A]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#0E171A]/70">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#0E171A]/65 bg-[#0F3D3E]/[0.04] rounded-xl p-4">
            <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
            <span>
              Written fee transparency provided by {clinicData.doctor} before
              any procedure begins.
            </span>
          </div>
        </div>

        {/* Sticky Bottom Direct Booking Bar */}
        <div className="p-5 sm:px-8 border-t border-[#0E171A]/[0.08] bg-white/90 backdrop-blur-xl flex flex-col sm:flex-row gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer flex-1 min-h-[48px] px-5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-[0_8px_20px_rgba(34,197,94,0.22)]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Book on WhatsApp
          </a>
          <a
            href={`tel:+${clinicData.phone}`}
            className="min-h-[48px] px-5 rounded-full border border-[#0E171A]/15 bg-[#FBF9F5] hover:border-[#0F3D3E] text-[#0E171A] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#0F3D3E]" />
            Call {clinicData.displayPhone}
          </a>
        </div>
      </div>
    </div>
  );
}
