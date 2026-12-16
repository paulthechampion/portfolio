import React, { useId } from "react";

// "PE" monogram: gold P, blue E on the site's navy. Same drawing as public/favicon.svg.
export default function Logo({ size = 32, className = "" }) {
  // Unique gradient ids, so several logos on one page (some hidden) all render.
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`logo ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Paul Enwerem logo"
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5DC7A" />
          <stop offset="1" stopColor="#CDB450" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4CC7F0" />
          <stop offset="1" stopColor="#009FD6" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#131C33" stroke="#2A3653" strokeWidth="2" />
      <path d="M15 46V18h11a9 9 0 0 1 0 18H15" fill="none" stroke={`url(#${id}g)`} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 18H40v28h10M40 32h8" fill="none" stroke={`url(#${id}b)`} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
