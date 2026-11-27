import React, { useMemo, useState } from "react";
import { Minus, Phone, Plus } from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import {
  EmergencyCareIcon,
  FirstVisitIcon,
  InsuranceIcon,
  PainFreeIcon,
  PostOpCareIcon,
  SterilizationIcon,
  TreatmentDurationIcon,
  WhatsAppIcon,
} from "./Icons";

interface FaqAccordionProps {
  clinicData: ClinicConfig;
  clinicWhatsappUrl: string;
}

type FaqGroup = "all" | "comfort" | "visits" | "claims";

interface FaqEntry {
  id: string;
  group: Exclude<FaqGroup, "all">;
  category: string;
  question: string;
  answer: string;
  highlights: string[];
  Icon: React.ComponentType<{ className?: string }>;
}

const FILTER_TABS: { id: FaqGroup; label: string }[] = [
  { id: "all", label: "All Questions" },
  { id: "comfort", label: "Comfort & Safety" },
  { id: "visits", label: "Visits & Recovery" },
  { id: "claims", label: "First Visit & Insurance" },
];

export function FaqAccordion({
  clinicData,
  clinicWhatsappUrl,
}: FaqAccordionProps) {
  const [activeGroup, setActiveGroup] = useState<FaqGroup>("all");
  const [openId, setOpenId] = useState<string | null>("pain-free");

  const faqEntries: FaqEntry[] = useMemo(
    () => [
      {
        id: "pain-free",
        group: "comfort",
        category: "Pain-Free Comfort",
        question:
          "Will a root canal, dental implant, or wisdom tooth extraction hurt?",
        answer: `No. Every procedure at ${clinicData.clinic} begins with flavored topical numbing gel before ultra-fine, computer-guided local anesthesia—so you do not even feel the pinch. Using quiet Swiss rotary endodontics and keyhole implant techniques, most patients feel only gentle vibration and walk out relaxed.`,
        highlights: [
          "Topical numbing gel applied before local anesthesia",
          "Quiet, vibration-minimized microscopic & keyhole tools",
        ],
        Icon: PainFreeIcon,
      },
      {
        id: "sterilization",
        group: "comfort",
        category: "Sterilization & Hygiene",
        question:
          "How do you ensure hospital-grade instrument hygiene and safety?",
        answer: `We follow an auditable 7-step European Class-B vacuum autoclave protocol. Every dental instrument is ultrasonically cleaned, sealed in individual indicator pouches, and opened chairside right in front of you. Single-use suction tips, gloves, and drapes are disposed of after every patient.`,
        highlights: [
          "Class-B vacuum autoclave pouches opened chairside",
          "Medical-grade surface disinfection between every visit",
        ],
        Icon: SterilizationIcon,
      },
      {
        id: "treatment-duration",
        group: "visits",
        category: "Treatment Duration",
        question:
          "How many visits are needed for root canals, crowns, or implants?",
        answer: `Most microscopic root canals are completed in a single 45-minute sitting, and sensitivity-free laser whitening takes just 40 minutes. Custom CAD/CAM zirconia crowns typically take two brief visits over 4–5 days, while keyhole implant placement takes under 30 minutes with minimal time off work.`,
        highlights: [
          "Single-sitting 45-min RCTs & 40-min laser brightening",
          "Zero-wait reserved OPD slots respecting your calendar",
        ],
        Icon: TreatmentDurationIcon,
      },
      {
        id: "emergency-relief",
        group: "visits",
        category: "Same-Day Emergency",
        question:
          "Can I get a same-day slot for sudden toothache, swelling, or a chipped tooth?",
        answer: `Yes. We hold dedicated priority slots each morning and evening at our ${clinicData.area} clinic for acute tooth pain, swollen gums, knocked-out or chipped teeth, and loose crowns. Message us on WhatsApp or call reception directly so we can stabilize your comfort the very same day.`,
        highlights: [
          "Priority same-day triage for acute pain & swelling",
          "Rapid stabilization and clear diagnosis on the first visit",
        ],
        Icon: EmergencyCareIcon,
      },
      {
        id: "post-op-care",
        group: "visits",
        category: "Post-Op Care",
        question:
          "What does post-procedure recovery and follow-up care look like?",
        answer: `Every treatment concludes with a written comfort roadmap from ${clinicData.doctor}—detailing soft-diet tips, desensitizing care, and direct WhatsApp check-ins the next morning. For implants, extractions, or microscopic RCTs, complimentary healing reviews are always included.`,
        highlights: [
          "Next-morning WhatsApp comfort check from the clinical desk",
          "Complimentary post-procedure healing & suture checks",
        ],
        Icon: PostOpCareIcon,
      },
      {
        id: "first-visit",
        group: "claims",
        category: "First Visit & Family",
        question:
          "What happens during my first consultation, and do you treat children and seniors?",
        answer: `Your first visit is unhurried and completely pressure-free. ${clinicData.doctor} listens to your concerns, takes a low-radiation digital scan or HD intraoral view so you can see everything on screen, and shares a conservative roadmap. We welcome young children, anxious adults, and senior citizens alike.`,
        highlights: [
          "Visual HD intraoral scan & plain-language diagnosis",
          "Gentle care tailored for children & senior citizens",
        ],
        Icon: FirstVisitIcon,
      },
      {
        id: "insurance",
        group: "claims",
        category: "Insurance & Claims",
        question:
          "Do you support ECHS, CGHS, and corporate health insurance reimbursement?",
        answer: `Yes. At ${clinicData.clinic}, we provide itemized medical receipts, pre- and post-treatment digital RVG radiographs, and signed specialist certificates required for corporate OPD dental claims and reimbursement, alongside dedicated guidance for eligible ECHS and CGHS beneficiaries.`,
        highlights: [
          "Itemized medical receipts & digital X-ray claim dossiers",
          "Dedicated ECHS, CGHS & corporate OPD claim assistance",
        ],
        Icon: InsuranceIcon,
      },
    ],
    [clinicData.clinic, clinicData.area, clinicData.doctor]
  );

  const visibleFaqs = useMemo(
    () =>
      activeGroup === "all"
        ? faqEntries
        : faqEntries.filter((item) => item.group === activeGroup),
    [activeGroup, faqEntries]
  );

  const handleGroupChange = (group: FaqGroup) => {
    setActiveGroup(group);
    const nextList =
      group === "all"
        ? faqEntries
        : faqEntries.filter((item) => item.group === group);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Editorial Column (4 cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89342] font-semibold">
            Patient Guidance
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0E171A] leading-[1.06]">
            Clarity before every{" "}
            <span className="italic font-normal text-[#0F3D3E]">
              appointment.
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#0E171A]/70">
            Straightforward answers to the most common questions patients ask
            about pain-free care, hygiene, timings, recovery, and first visits
            at {clinicData.clinic}.
          </p>

          <div className="mt-8 pt-6 border-t border-[#0E171A]/[0.08] space-y-3">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#0E171A]/55 font-medium">
              Still have a clinical question?
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={clinicWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                Ask on WhatsApp
              </a>
              <a
                href={`tel:+${clinicData.phone}`}
                className="min-h-[44px] px-5 rounded-full border border-[#0E171A]/15 bg-white/80 hover:border-[#0F3D3E] text-[#0E171A] text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                Call Desk
              </a>
            </div>
          </div>
        </div>

        {/* Right Swiss Hairline Accordion Column (8 cols) */}
        <div className="lg:col-span-8">
          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter patient FAQs by topic"
            className="flex flex-wrap items-center gap-2 mb-5"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleGroupChange(tab.id)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 border whitespace-nowrap ${
                    selected
                      ? "bg-[#0F3D3E] text-[#FBF9F5] border-[#0F3D3E] shadow-[0_6px_16px_rgba(15,61,62,0.16)]"
                      : "bg-white/75 text-[#0E171A]/75 border-[#0E171A]/10 hover:border-[#0F3D3E]/35 hover:text-[#0F3D3E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id="faq-accordion"
            className="glass-porcelain rounded-[28px] overflow-hidden divide-y divide-[#0E171A]/[0.08]"
          >
            {visibleFaqs.map((item) => {
              const isOpen = openId === item.id;
              const IconComponent = item.Icon;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`faq-item transition-colors duration-300 ${
                    isOpen ? "bg-white/80" : "bg-transparent hover:bg-white/45"
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="group w-full min-h-[86px] px-5 sm:px-8 py-6 text-left flex items-start gap-4 sm:gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F3D3E]"
                    >
                      {/* Minimalist Line-Art Icon aligned directly beside the question */}
                      <span
                        className={`mt-0.5 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#0F3D3E]/[0.06] border-[#B89342]/50 text-[#0F3D3E] shadow-[0_6px_18px_rgba(15,61,62,0.08)]"
                            : "bg-[#FBF9F5] border-[#0E171A]/[0.09] text-[#0F3D3E]/85 group-hover:border-[#B89342]/40"
                        }`}
                      >
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                      </span>

                      {/* Category Micro-Label + Editorial Serif Question */}
                      <span className="flex-1 min-w-0 pr-2">
                        <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#B89342] font-semibold leading-none">
                          {item.category}
                        </span>
                        <span className="mt-2 block font-editorial text-[21px] sm:text-[24px] font-semibold tracking-[-0.02em] leading-[1.22] text-[#0E171A] group-hover:text-[#0F3D3E] transition-colors">
                          {item.question}
                        </span>
                      </span>

                      {/* Refined Plus / Minus Affordance */}
                      <span
                        aria-hidden="true"
                        className={`mt-1 w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#0F3D3E] border-[#0F3D3E] text-[#FBF9F5]"
                            : "border-[#0E171A]/12 text-[#0E171A]/70 group-hover:border-[#0F3D3E]/40 group-hover:text-[#0F3D3E]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS Grid Accordion Panel */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-8 pb-7 pt-0.5 sm:pl-[100px] sm:pr-12">
                        <p className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#0E171A]/75">
                          {item.answer}
                        </p>

                        <ul className="mt-4 pt-4 border-t border-[#0E171A]/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[12.5px] text-[#0F3D3E]/90 leading-snug"
                            >
                              <span
                                className="text-[#B89342] mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
