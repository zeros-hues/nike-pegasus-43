import React from "react";

interface IconProps {
  className?: string;
}

export function NikeBackIcon({ className = "w-[22px] h-[22px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

/** Nike open-loop monoline Search icon (clean break before diagonal stem) */
export function NikeSearchIcon({ className = "w-[22px] h-[22px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.25 20.25L15.1 15.1A6.5 6.5 0 1 1 16.6 12.6" />
    </svg>
  );
}

/** Nike continuous single-stroke Shopping Bag icon with shoulder break */
export function NikeBagIcon({ className = "w-[22px] h-[22px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8.5h3.5v8a3.5 3.5 0 0 1-3.5 3.5H8a3.5 3.5 0 0 1-3.5-3.5v-8h10V6.25a2.5 2.5 0 0 0-5 0V8.5" />
    </svg>
  );
}

/** Nike minimal 3-bar horizontal Menu icon */
export function NikeMenuIcon({ className = "w-[22px] h-[22px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 6.75h16M4 12h16M4 17.25h16" />
    </svg>
  );
}

export function NikeHeartIcon({
  filled = false,
  className = "w-[20px] h-[20px]",
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "#111111" : "none"}
      stroke="#111111"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

/** Monoline return/exchange parcel box icon */
export function NikeReturnBoxIcon({
  className = "w-[20px] h-[20px]",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 7.5h15v10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-10z" />
      <path d="M9.5 7.5v3h5v-3" />
      <path d="M9.25 14.5l1.8 1.75L14.75 12.5" />
    </svg>
  );
}

/** Monoline cargo delivery truck icon */
export function NikeTruckIcon({ className = "w-[20px] h-[20px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 7.5h10.5v9H3.5z" />
      <path d="M14 10h4l2.5 3v3.5H14" />
      <circle cx="7.5" cy="17.5" r="2" fill="#FFFFFF" />
      <circle cx="17" cy="17.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export function NikeChevronIcon({
  rotated = false,
  className = "w-[18px] h-[18px]",
}: IconProps & { rotated?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${className} transition-transform duration-[240ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
        rotated ? "rotate-180" : "rotate-0"
      }`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function NikeCloseIcon({ className = "w-[20px] h-[20px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
