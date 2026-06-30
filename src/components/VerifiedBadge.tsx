"use client";

import { useId } from "react";

interface VerifiedBadgeProps {
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

const SIZES = {
  sm: { icon: 18, text: "text-[10px]" },
  md: { icon: 22, text: "text-xs" },
};

export function VerifiedBadge({
  size = "sm",
  showLabel = true,
  className = "",
}: VerifiedBadgeProps) {
  const uid = useId();
  const { icon, text } = SIZES[size];
  const gradId = `verified-grad-${uid}`;

  return (
    <span
      className={`inline-flex items-center gap-1 ${className}`}
      title="Zweryfikowana firma"
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="20" y2="22">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" fill={`url(#${gradId})`} />
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="0.75"
        />
        <path
          d="M7.5 12.2l2.6 2.6 6.4-6.5"
          stroke="#fff"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showLabel && (
        <span
          className={`font-medium uppercase tracking-wide text-emerald-700 ${text}`}
        >
          Zweryfikowana
        </span>
      )}
    </span>
  );
}

export function VerifiedIcon({
  size = 18,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const uid = useId();
  const gradId = `verified-icon-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Zweryfikowana"
      className={`shrink-0 ${className}`}
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="20" y2="22">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill={`url(#${gradId})`} />
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="0.75"
      />
      <path
        d="M7.5 12.2l2.6 2.6 6.4-6.5"
        stroke="#fff"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
