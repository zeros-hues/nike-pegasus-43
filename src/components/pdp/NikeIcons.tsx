import React from "react";

interface IconProps {
  className?: string;
}

/** Nike open-loop monoline Search icon */
export function NikeSearchIcon({ className = "w-[24px] h-[24px]" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      role="img"
      width="24px"
      height="24px"
      fill="none"
      className={className}
    >
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        d="M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853"
      />
    </svg>
  );
}

/** Nike continuous single-stroke Shopping Bag icon */
export function NikeBagIcon({ className = "w-[24px] h-[24px]" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      role="img"
      width="24px"
      height="24px"
      fill="none"
      className={className}
    >
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        d="M8.25 8.25V6a2.25 2.25 0 012.25-2.25h3a2.25 2.25 0 110 4.5H3.75v8.25a3.75 3.75 0 003.75 3.75h9a3.75 3.75 0 003.75-3.75V8.25H17.5"
      />
    </svg>
  );
}

/** Nike minimal 3-bar horizontal Menu icon */
export function NikeMenuIcon({ className = "w-[24px] h-[24px]" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      role="img"
      width="24px"
      height="24px"
      fill="none"
      className={className}
    >
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M4 6.75h16M4 12h16M4 17.25h16"
      />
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
