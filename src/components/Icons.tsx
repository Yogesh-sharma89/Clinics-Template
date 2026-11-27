import React from "react";

export function LotusToothMonogram({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Swiss hairline octagon-circle emblem */}
      <circle
        cx="22"
        cy="22"
        r="20.25"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.22"
      />
      {/* Left lotus petal */}
      <path
        d="M14.5 23.5C10.5 21.8 8.5 18.2 9.4 14.4C12.7 15.1 15.2 17.5 16.2 20.6"
        stroke="#B89342"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right lotus petal */}
      <path
        d="M29.5 23.5C33.5 21.8 35.5 18.2 34.6 14.4C31.3 15.1 28.8 17.5 27.8 20.6"
        stroke="#B89342"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central geometric tooth silhouette */}
      <path
        d="M16.2 14.5C17.8 13 20.1 13.8 22 15.1C23.9 13.8 26.2 13 27.8 14.5C29.8 16.4 29.8 20.1 28.5 23.4C27.5 26 26.8 29.8 25.3 31.8C24.5 32.9 23.4 32.5 23.1 30.8C22.8 29.1 22.5 26.8 22 26.8C21.5 26.8 21.2 29.1 20.9 30.8C20.6 32.5 19.5 32.9 18.7 31.8C17.2 29.8 16.5 26 15.5 23.4C14.2 20.1 14.2 16.4 16.2 14.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fine crown reflection arc */}
      <path
        d="M18.3 17.6C19.3 16.8 20.4 17 21.3 17.6"
        stroke="#B89342"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoogleGLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.502 2 2 6.494 2 12.018c0 1.768.463 3.495 1.344 5.018L2 22l5.106-1.338a9.974 9.974 0 0 0 4.925 1.293h.004c5.527 0 10.025-4.494 10.027-10.018A9.978 9.978 0 0 0 19.124 4.93 9.963 9.963 0 0 0 12.031 2Zm5.85 14.236c-.246.693-1.44 1.326-1.988 1.404-.507.075-1.15.106-1.856-.118-.428-.136-.978-.317-1.682-.621-2.96-1.277-4.892-4.262-5.04-4.458-.148-.196-1.204-1.6-1.204-3.052 0-1.452.762-2.165 1.032-2.46.27-.295.59-.369.786-.369.197 0 .394.002.566.01.182.01.425-.069.665.507.246.59.836 2.04.909 2.187.074.148.123.32.025.517-.099.196-.148.319-.295.491-.148.172-.31.384-.443.516-.147.147-.301.307-.13.602.172.295.764 1.26 1.641 2.042 1.128 1.005 2.078 1.317 2.373 1.464.295.148.467.123.64-.074.172-.196.737-.86.934-1.155.197-.295.394-.246.664-.148.27.099 1.722.812 2.017.96.295.147.492.221.565.344.074.123.074.713-.172 1.406Z" />
    </svg>
  );
}

export function GoldStars({
  count = 5,
  className = "w-3.5 h-3.5",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#B89342]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 0 0-.364-1.118L2.063 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.96Z" />
        </svg>
      ))}
    </span>
  );
}

/* Minimalist Swiss Line-Art FAQ Icons */

export function InsuranceIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural shield */}
      <path
        d="M18 4.25L7.5 8.5V17.2C7.5 23.85 11.95 29.15 18 31.75C24.05 29.15 28.5 23.85 28.5 17.2V8.5L18 4.25Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner recessed hairline */}
      <path
        d="M18 7.5L10.5 10.55V17.1C10.5 21.85 13.75 25.8 18 27.9"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Champagne Brass verification check */}
      <path
        d="M13.75 18.1L16.65 21L22.5 14.8"
        stroke="#B89342"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PostOpCareIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer calm sanctuary halo */}
      <circle
        cx="18"
        cy="18"
        r="13.25"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.22"
      />
      {/* Gentle cradling petals / recovery hands */}
      <path
        d="M18 26.75C13.1 25.4 9.5 21.2 9.5 15.6C13.3 15.8 16.5 18.2 18 22.1C19.5 18.2 22.7 15.8 26.5 15.6C26.5 21.2 22.9 25.4 18 26.75Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central Champagne Brass botanical bud / healing emblem */}
      <path
        d="M18 9.25C19.95 11.45 20.6 13.95 18 17C15.4 13.95 16.05 11.45 18 9.25Z"
        stroke="#B89342"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TreatmentDurationIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Swiss precision dial */}
      <circle
        cx="18"
        cy="19"
        r="11.75"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Top chronometer crown */}
      <path
        d="M15.25 4.75H20.75M18 4.75V7.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Cardinal hairline indices */}
      <path
        d="M18 10.2V11.6M26.8 19H25.4M18 27.8V26.4M9.2 19H10.6"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      {/* Champagne Brass precision hands */}
      <path
        d="M18 13.25V19L22.4 21.5"
        stroke="#B89342"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="19" r="1.25" fill="#B89342" />
    </svg>
  );
}

export function PaymentPlansIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural card silhouette */}
      <rect
        x="4.75"
        y="8.75"
        width="26.5"
        height="18.5"
        rx="3.25"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Precision top ledger line */}
      <path
        d="M4.75 14.5H31.25"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.45"
      />
      {/* Equalized installment bars */}
      <path
        d="M9.5 20.25H14.5M9.5 23.25H17.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Champagne Brass 0% equilibrium mark */}
      <circle
        cx="24.25"
        cy="21.25"
        r="2.65"
        stroke="#B89342"
        strokeWidth="1.3"
      />
      <path
        d="M22.75 22.75L25.75 19.75"
        stroke="#B89342"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PainFreeIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle feather silhouette representing painless touch */}
      <path
        d="M27.25 8.75C22.4 8.75 16.5 11.2 12.6 15.1C9.75 17.95 8.75 21.6 8.75 24.75V27.25H11.25C14.4 27.25 18.05 26.25 20.9 23.4C24.8 19.5 27.25 13.6 27.25 8.75Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate quill spine in Champagne Brass */}
      <path
        d="M7.5 28.5L22.5 13.5"
        stroke="#B89342"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M14.5 21.5H19.25M17.5 18.5V14.25"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SterilizationIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sealed sterile chamber diamond-circle */}
      <circle
        cx="18"
        cy="18"
        r="12.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.3"
      />
      {/* Four-point surgical cleanliness star */}
      <path
        d="M18 7.25C18.55 12.9 23.1 17.45 28.75 18C23.1 18.55 18.55 23.1 18 28.75C17.45 23.1 12.9 18.55 7.25 18C12.9 17.45 17.45 12.9 18 7.25Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Champagne Brass core seal */}
      <circle
        cx="18"
        cy="18"
        r="2.4"
        stroke="#B89342"
        strokeWidth="1.35"
      />
    </svg>
  );
}

export function EmergencyCareIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Calm priority frame */}
      <rect
        x="6"
        y="6"
        width="24"
        height="24"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Precision clinical cross */}
      <path
        d="M18 11.75V24.25M11.75 18H24.25"
        stroke="#B89342"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      {/* Subtle inner corner accents */}
      <circle
        cx="18"
        cy="18"
        r="9.25"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.24"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

export function FirstVisitIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Consultation dossier */}
      <rect
        x="8.25"
        y="5.75"
        width="19.5"
        height="24.5"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Top binding clip */}
      <path
        d="M14.25 5.75V7.75C14.25 8.44 14.81 9 15.5 9H20.5C21.19 9 21.75 8.44 21.75 7.75V5.75"
        stroke="#B89342"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Diagnostic lines */}
      <path
        d="M12.75 14.75H23.25M12.75 19.25H23.25M12.75 23.75H18.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      {/* Champagne Brass highlight dot */}
      <circle cx="22.5" cy="23.75" r="1.4" fill="#B89342" />
    </svg>
  );
}

export function ConciergeEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Refined dialogue sanctuary contour */}
      <path
        d="M20 4.25C11.3 4.25 4.25 10.95 4.25 19.25C4.25 22.7 5.5 25.88 7.6 28.4L6.1 34.1L12.35 32.3C14.65 33.55 17.25 34.25 20 34.25C28.7 34.25 35.75 27.55 35.75 19.25C35.75 10.95 28.7 4.25 20 4.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate Champagne Brass lotus-arc petals */}
      <path
        d="M14.3 20.5C11.9 19.4 10.9 17.2 11.5 14.9C13.4 15.4 14.9 16.9 15.5 18.8"
        stroke="#B89342"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.7 20.5C28.1 19.4 29.1 17.2 28.5 14.9C26.6 15.4 25.1 16.9 24.5 18.8"
        stroke="#B89342"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Signature fine-line tooth silhouette inside dialogue emblem */}
      <path
        d="M16.1 14.3C17.2 13.3 18.8 13.8 20 14.7C21.2 13.8 22.8 13.3 23.9 14.3C25.2 15.6 25.2 18.1 24.3 20.4C23.6 22.2 23.1 24.7 22.1 26C21.5 26.8 20.8 26.5 20.6 25.3C20.4 24.2 20.2 22.7 20 22.7C19.8 22.7 19.6 24.2 19.4 25.3C19.2 26.5 18.5 26.8 17.9 26C16.9 24.7 16.4 22.2 15.7 20.4C14.8 18.1 14.8 15.6 16.1 14.3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle brass sparkle dot at crest */}
      <circle cx="20" cy="10.2" r="1.15" fill="#B89342" />
    </svg>
  );
}



