import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MoveHorizontal, ShieldCheck } from "lucide-react";

const SMILE_IMAGE_URL =
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80&fm=webp";

const ACCREDITATION_ITEMS = [
  "IDA CERTIFIED",
  "AIIMS & MANIPAL ALUMNI",
  "DIGITAL PAINLESS ANESTHESIA",
  "CLASS-B STERILIZATION",
  "0% EMI & ECHS/CGHS",
];

export function SmileSlider() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Damped 3D perspective tilt via gsap.quickTo
  const tiltRef = useRef<{
    rx: ((v: number) => gsap.core.Tween) | null;
    ry: ((v: number) => gsap.core.Tween) | null;
  }>({ rx: null, ry: null });

  useEffect(() => {
    if (!stageRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (!stageRef.current) return;
      tiltRef.current.rx = gsap.quickTo(stageRef.current, "rotateX", {
        duration: 0.65,
        ease: "power3.out",
      });
      tiltRef.current.ry = gsap.quickTo(stageRef.current, "rotateY", {
        duration: 0.65,
        ease: "power3.out",
      });
    }, stageRef);

    return () => {
      tiltRef.current.rx = null;
      tiltRef.current.ry = null;
      ctx.revert();
    };
  }, []);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging || e.pointerType === "touch") return;
    if (!stageRef.current || !tiltRef.current.rx || !tiltRef.current.ry) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.rx(-normY * 7);
    tiltRef.current.ry(normX * 8);
  };

  const handleStagePointerLeave = () => {
    if (tiltRef.current.rx && tiltRef.current.ry) {
      tiltRef.current.rx(0);
      tiltRef.current.ry(0);
    }
  };

  const updateSliderFromClientX = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(6, Math.min(94, pct)));
  };

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(e.clientX);
  };

  const handleSliderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((p) => Math.max(6, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((p) => Math.min(94, p + 4));
    }
  };

  return (
    <div className="hero-parallax-stage relative w-full">
      {/* 3D Perspective Container */}
      <div
        className="relative"
        style={{ perspective: "1200px" }}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
      >
        <div
          ref={stageRef}
          className="relative glass-porcelain rounded-[28px] p-3 sm:p-3.5 shadow-[0_30px_70px_-24px_rgba(14,23,26,0.16)] will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Pixel-Aligned Before / After Smile Frame */}
          <div
            ref={sliderContainerRef}
            onPointerDown={handleSliderPointerDown}
            onPointerMove={handleSliderPointerMove}
            onPointerUp={handleSliderPointerUp}
            onPointerCancel={handleSliderPointerUp}
            className="relative aspect-[4/4.6] sm:aspect-[4/4.35] w-full rounded-[20px] overflow-hidden select-none touch-pan-y cursor-ew-resize bg-[#EDE8DF]"
          >
            {!imgError ? (
              <>
                {/* AFTER Layer (Base — crisp luminous porcelain-white) */}
                <img
                  src={SMILE_IMAGE_URL}
                  alt="Luminous smile after 40-minute laser enamel brightening"
                  width={800}
                  height={920}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  style={{ filter: "brightness(1.06) contrast(1.03)" }}
                />

                {/* BEFORE Layer (Clipped pixel-exact overlay — warm natural enamel shade) */}
                <img
                  src={SMILE_IMAGE_URL}
                  alt=""
                  aria-hidden="true"
                  width={800}
                  height={920}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  style={{
                    filter: "sepia(0.28) saturate(1.25) brightness(0.94)",
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                />
              </>
            ) : (
              /* Resilient Editorial Fallback if external photo is blocked */
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F4] via-[#F2EFE8] to-[#E2ECEB] flex items-center justify-center">
                  <div className="text-center px-6">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#0F3D3E]/70">
                      Porcelain Luminance
                    </p>
                    <p className="font-editorial text-4xl text-[#0F3D3E] italic mt-2">
                      Shade B1
                    </p>
                  </div>
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#EDE3D0] via-[#E5D7BC] to-[#D9C7A3] flex items-center justify-center"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <div className="text-center px-6">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#0E171A]/60">
                      Natural Enamel
                    </p>
                    <p className="font-editorial text-4xl text-[#0E171A] italic mt-2">
                      Shade A3
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Measured bottom contrast scrim for crisp label legibility */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E171A]/65 via-[#0E171A]/20 to-transparent" />

            {/* Subtle top hairline frame sheen */}
            <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/30" />

            {/* Vertical Hairline Divider + Tactile Handle */}
            <div
              className="absolute inset-y-0 z-10 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-px h-full bg-white/95 shadow-[0_0_12px_rgba(14,23,26,0.35)] -translate-x-1/2" />
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare natural enamel shade and laser whitening result"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={handleSliderKeyDown}
                className="pointer-events-auto touch-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#0F3D3E] shadow-[0_8px_24px_rgba(14,23,26,0.28)] border border-[#0E171A]/10 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89342]"
              >
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom Comparison Labels */}
            <div className="pointer-events-none absolute bottom-3.5 inset-x-3.5 z-10 flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.06em]">
              <span className="px-3 py-1.5 rounded-full bg-[#0E171A]/60 backdrop-blur-md text-white/95 border border-white/15">
                Natural Shade
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#0F3D3E] border border-[#0F3D3E]/15 shadow-sm">
                After Laser Brightening
              </span>
            </div>
          </div>

          {/* Interactive Hint Caption Inside Frame Base */}
          <div className="mt-3 px-2 flex items-center justify-between text-[11px] text-[#0E171A]/60">
            <span className="tracking-[0.14em] uppercase">
              Drag to compare enamel shade
            </span>
            <span className="tabular-nums font-medium text-[#0F3D3E]">
              40 Min • Zero Sensitivity
            </span>
          </div>
        </div>

        {/* Floating Frosted Tag — Top Left: Live Next Slot */}
        <div className="hidden sm:flex items-center gap-2.5 absolute top-5 left-5 lg:-top-4 lg:-left-4 z-20 glass-porcelain px-4 py-2.5 rounded-full shadow-[0_12px_32px_rgba(14,23,26,0.1)] pointer-events-none">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]" />
          </span>
          <span className="text-[12px] font-medium text-[#0E171A] whitespace-nowrap tabular-nums">
            Next Slot: Today, 5:30 PM
          </span>
        </div>

        {/* Floating Frosted Tag — Lower Right: Class-B Autoclave Sterile */}
        <div className="hidden sm:flex items-center gap-2 absolute -bottom-3 right-3 lg:-bottom-3 lg:-right-3 z-20 glass-porcelain px-4 py-2.5 rounded-full shadow-[0_12px_32px_rgba(14,23,26,0.1)] pointer-events-none">
          <ShieldCheck className="w-4 h-4 text-[#B89342] shrink-0" />
          <span className="text-[12px] font-medium text-[#0E171A] whitespace-nowrap">
            Class-B Autoclave Sterile
          </span>
        </div>
      </div>

      {/* Mobile inline status strip (avoids overflowing narrow 360px edges) */}
      <div className="mt-3 flex sm:hidden flex-wrap items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#0E171A]/85 tabular-nums">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
          </span>
          Next Slot: Today, 5:30 PM
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0E171A]/75">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B89342]" />
          Class-B Autoclave Sterile
        </span>
      </div>

      {/* Whisper-Quiet Slow-Gliding Accreditation Ticker */}
      <div className="mt-6 sm:mt-8 overflow-hidden relative border-y border-[#0E171A]/[0.08] py-3">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 z-10"
          style={{
            background: "linear-gradient(to right, #FBF9F5, transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 z-10"
          style={{
            background: "linear-gradient(to left, #FBF9F5, transparent)",
          }}
        />
        <div className="animate-accreditation items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center shrink-0"
            >
              {ACCREDITATION_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#0E171A]/55 whitespace-nowrap"
                >
                  <span className="px-4">{item}</span>
                  <span className="text-[#B89342]" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
