import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import { WhatsAppIcon } from "./Icons";

interface PatientStoriesCarouselProps {
  clinicData: ClinicConfig;
}

interface StoryBeat {
  startSec: number;
  label: string;
  caption: string;
}

interface PatientStory {
  id: string;
  patientName: string;
  patientMeta: string;
  treatment: string;
  durationSec: number;
  posterUrl: string;
  videoUrl?: string;
  headline: string;
  outcomeNote: string;
  beats: StoryBeat[];
}

const WHATSAPP_NUMBER = "918930554095";

function formatTimecode(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function PatientStoriesCarousel({
  clinicData,
}: PatientStoriesCarouselProps) {
  const stories = useMemo<PatientStory[]>(() => {
    const rev1 = clinicData.reviews[0];
    const rev2 = clinicData.reviews[1];
    const rev3 = clinicData.reviews[2];

    return [
      {
        id: "story-rct",
        patientName: rev1?.name || "Ananya Verma",
        patientMeta: clinicData.area,
        treatment: rev1?.treatment || "Painless Microscopic RCT",
        durationSec: 18,
        posterUrl: "/src/assets/images/patient_story_rct_1795778539302.jpg",
        headline: "Walked in anxious, finished in one calm 45-minute sitting.",
        outcomeNote: "Single-visit comfort • Zero post-visit sensitivity",
        beats: [
          {
            startSec: 0,
            label: "Before the visit",
            caption:
              "“I had put off seeing a dentist for months because I was terrified of root canal injections.”",
          },
          {
            startSec: 6,
            label: "In the sanctuary",
            caption: `“At ${clinicData.clinic}, they numbed my gum gently first and walked me through the digital scan without rushing.”`,
          },
          {
            startSec: 12,
            label: "After 45 minutes",
            caption:
              "“It was completely painless—I had coffee calmly the same evening and didn’t need a second sitting.”",
          },
        ],
      },
      {
        id: "story-implants",
        patientName: rev2?.name || "Rajesh Malhotra",
        patientMeta: clinicData.area,
        treatment: rev2?.treatment || "Swiss Dental Implants",
        durationSec: 20,
        posterUrl:
          "/src/assets/images/patient_story_implants_1795778541347.jpg",
        headline: "Permanent teeth that feel indistinguishable from my own.",
        outcomeNote: "3D-guided keyhole placement • Lifetime fixture warranty",
        beats: [
          {
            startSec: 0,
            label: "The decision",
            caption:
              "“Missing two molars made chewing uncomfortable, and I wanted a fixed, long-term solution.”",
          },
          {
            startSec: 7,
            label: "Digital precision",
            caption: `“${clinicData.doctor} mapped every millimeter on a 3D scan beforehand—the keyhole placement took barely half an hour.”`,
          },
          {
            startSec: 13.5,
            label: "Everyday confidence",
            caption:
              "“Now I enjoy every meal effortlessly. The hygiene, follow-up calls, and calm pace felt truly world-class.”",
          },
        ],
      },
      {
        id: "story-aligners",
        patientName: rev3?.name || "Priya Nair",
        patientMeta: clinicData.area,
        treatment: rev3?.treatment || "Clear Aligners & Smile Care",
        durationSec: 18,
        posterUrl:
          "/src/assets/images/patient_story_aligners_1795778540850.jpg",
        headline: "Saw my future smile on a 3D scan before even beginning.",
        outcomeNote: "Zero metal wires • Natural enamel preservation",
        beats: [
          {
            startSec: 0,
            label: "Initial consultation",
            caption:
              "“I wanted straighter teeth for work presentations without noticeable metal braces or awkward molds.”",
          },
          {
            startSec: 6,
            label: "5-minute 3D preview",
            caption: `“The optical wand scanned my teeth cleanly in minutes, and ${clinicData.clinic} showed me the exact month-by-month alignment.”`,
          },
          {
            startSec: 12,
            label: "Natural result",
            caption:
              "“Nobody even noticed I was wearing aligners—just that my smile looked brighter and completely natural.”",
          },
        ],
      },
    ];
  }, [clinicData.clinic, clinicData.area, clinicData.doctor, clinicData.reviews]);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [elapsedMap, setElapsedMap] = useState<Record<string, number>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const railRef = useRef<HTMLDivElement | null>(null);

  // Smooth playback timer for the active editorial story reel
  useEffect(() => {
    if (!playingId) return;
    const activeStory = stories.find((s) => s.id === playingId);
    if (!activeStory) return;

    const tickMs = 100;
    const timer = window.setInterval(() => {
      setElapsedMap((prev) => {
        const next = (prev[playingId] ?? 0) + tickMs / 1000;
        if (next >= activeStory.durationSec) {
          return { ...prev, [playingId]: 0 };
        }
        return { ...prev, [playingId]: next };
      });
    }, tickMs);

    const handleVisibility = () => {
      if (document.hidden) {
        setPlayingId(null);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [playingId, stories]);

  const togglePlay = (storyId: string) => {
    setPlayingId((curr) => (curr === storyId ? null : storyId));
  };

  const restartStory = (storyId: string) => {
    setElapsedMap((prev) => ({ ...prev, [storyId]: 0 }));
    setPlayingId(storyId);
  };

  const handleScrub = (
    e: React.MouseEvent<HTMLDivElement>,
    story: PatientStory
  ) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setElapsedMap((prev) => ({
      ...prev,
      [story.id]: ratio * story.durationSec,
    }));
    setPlayingId(story.id);
  };

  const scrollRail = (direction: "prev" | "next") => {
    if (!railRef.current) return;
    const amount = Math.min(420, railRef.current.clientWidth * 0.85);
    railRef.current.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="stories"
      className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header + Carousel Arrows */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89342] font-semibold">
            Patient Success Stories
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0E171A] leading-[1.06]">
            Candid moments from inside the{" "}
            <span className="italic font-normal text-[#0F3D3E]">
              sanctuary.
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#0E171A]/68 max-w-xl">
            Short documentary story reels capturing how patients at{" "}
            {clinicData.clinic} experience painless care, calm diagnostics, and
            natural smile restoration.
          </p>
        </div>

        {/* Desktop & Mobile Carousel Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollRail("prev")}
            aria-label="Previous patient story"
            className="w-11 h-11 rounded-full border border-[#0E171A]/15 bg-white/80 hover:border-[#0F3D3E] hover:text-[#0F3D3E] text-[#0E171A] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail("next")}
            aria-label="Next patient story"
            className="w-11 h-11 rounded-full border border-[#0E171A]/15 bg-white/80 hover:border-[#0F3D3E] hover:text-[#0F3D3E] text-[#0E171A] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel on Mobile/Tablet + Architectural 3-Up Stage on Desktop */}
      <div
        ref={railRef}
        className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 lg:mx-0 lg:px-0"
      >
        {stories.map((story) => {
          const isPlaying = playingId === story.id;
          const elapsed = elapsedMap[story.id] ?? 0;
          const progressPct = Math.min(100, (elapsed / story.durationSec) * 100);

          const activeBeat =
            [...story.beats]
              .reverse()
              .find((b) => elapsed >= b.startSec) || story.beats[0];

          const waBookUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            `Hello ${clinicData.clinic} (${clinicData.area}), I watched the patient story for ${story.treatment} and would like to book a consultation.`
          )}`;

          return (
            <article
              key={story.id}
              className="snap-center shrink-0 w-[86vw] sm:w-[370px] lg:w-auto glass-porcelain rounded-[28px] p-3 flex flex-col shadow-[0_20px_50px_-28px_rgba(14,23,26,0.16)]"
            >
              {/* 3:4 Vertical Documentary Reel Frame */}
              <div
                onClick={() => togglePlay(story.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    togglePlay(story.id);
                  }
                }}
                aria-label={`${isPlaying ? "Pause" : "Play"} patient story by ${story.patientName}`}
                className="group relative aspect-[3/4] w-full rounded-[20px] overflow-hidden bg-[#132024] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E]"
              >
                {story.videoUrl ? (
                  <video
                    src={story.videoUrl}
                    poster={story.posterUrl}
                    playsInline
                    muted
                    loop
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : !imgErrors[story.id] ? (
                  <img
                    src={story.posterUrl}
                    alt={`${story.patientName} — ${story.treatment} patient story`}
                    width={600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [story.id]: true }))
                    }
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ${
                      isPlaying
                        ? "story-reel-playing"
                        : "group-hover:scale-[1.03]"
                    }`}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#16272B] via-[#0E171A] to-[#0F3D3E] flex items-center justify-center p-8 text-center">
                    <p className="font-editorial italic text-2xl text-[#D4B46A]">
                      {story.treatment}
                    </p>
                  </div>
                )}

                {/* Measured Cinematic Contrast Scrims */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0E171A]/65 via-[#0E171A]/20 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#0E171A]/92 via-[#0E171A]/55 to-transparent" />

                {/* Top Reel Header: Treatment Micro-Label + Timecode */}
                <div className="absolute top-3.5 inset-x-3.5 z-10 flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-white/90">
                  <span className="font-medium truncate">
                    {story.treatment}
                  </span>
                  <span className="tabular-nums text-[#D4B46A] font-medium shrink-0">
                    {formatTimecode(elapsed)} /{" "}
                    {formatTimecode(story.durationSec)}
                  </span>
                </div>

                {/* Center Play / Pause Medallion */}
                <div
                  className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${
                    isPlaying
                      ? "opacity-0 group-hover:opacity-100"
                      : "opacity-100"
                  }`}
                >
                  <span className="w-14 h-14 rounded-full bg-[#FBF9F5]/88 backdrop-blur-md text-[#0F3D3E] border border-white/50 shadow-[0_12px_32px_rgba(14,23,26,0.35)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </span>
                </div>

                {/* Synchronized Candid Subtitle Overlay + Timeline Scrubber */}
                <div className="absolute inset-x-4 bottom-4 z-10">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#D4B46A] font-semibold">
                    {activeBeat.label}
                  </p>
                  <p className="mt-1.5 font-editorial italic text-[20px] sm:text-[21px] leading-[1.3] text-white/95 min-h-[78px]">
                    {activeBeat.caption}
                  </p>

                  {/* Interactive Timeline Scrubber */}
                  <div className="mt-3.5 flex items-center gap-2.5">
                    <div
                      onClick={(e) => handleScrub(e, story)}
                      role="progressbar"
                      aria-label={`Story playback progress for ${story.patientName}`}
                      aria-valuemin={0}
                      aria-valuemax={story.durationSec}
                      aria-valuenow={Math.round(elapsed)}
                      className="flex-1 py-2 cursor-pointer"
                    >
                      <div className="h-[3px] w-full rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full bg-[#D4B46A] rounded-full transition-[width] duration-100 ease-linear"
                          style={{
                            width: `${isPlaying || elapsed > 0 ? progressPct : 14}%`,
                          }}
                        />
                      </div>
                    </div>

                    {elapsed > 0.5 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          restartStory(story.id);
                        }}
                        aria-label="Replay story"
                        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Clean Porcelain Footer Metadata + Direct Consultation Link */}
              <div className="px-2.5 pt-4 pb-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-semibold tracking-[-0.02em] text-[#0E171A]">
                      {story.patientName}
                    </h3>
                    <span className="text-[11px] text-[#0E171A]/50 truncate">
                      {story.patientMeta}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#0E171A]/70 leading-snug">
                    {story.headline}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#0E171A]/[0.07] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#0F3D3E]/80 font-medium truncate">
                    {story.outcomeNote}
                  </span>
                  <a
                    href={waBookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#15803D] hover:text-[#16A34A] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    Inquire
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Subtle Mobile Swipe Cue */}
      <p className="lg:hidden text-center text-[11px] tracking-[0.16em] uppercase text-[#0E171A]/45 mt-4">
        Tap any reel to play • Swipe for more stories →
      </p>
    </section>
  );
}
