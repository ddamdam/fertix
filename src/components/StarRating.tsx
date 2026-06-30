interface StarRatingProps {
  value: number;
  reviewCount?: number;
  size?: "sm" | "md";
  showValue?: boolean;
}

const STAR_PATH =
  "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z";

function StarIcon({ fill }: { fill: number }) {
  const clamped = Math.min(1, Math.max(0, fill));

  return (
    <span className="relative inline-block h-[1em] w-[1em] shrink-0" aria-hidden>
      <svg
        viewBox="0 0 24 24"
        className="h-[1em] w-[1em] text-fertix-border"
        fill="currentColor"
      >
        <path d={STAR_PATH} />
      </svg>
      <span
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${clamped * 100}%` }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[1em] w-[1em] text-fertix-gold"
          fill="currentColor"
        >
          <path d={STAR_PATH} />
        </svg>
      </span>
    </span>
  );
}

function getStarFills(rating: number): number[] {
  return Array.from({ length: 5 }, (_, i) => {
    const starIndex = i + 1;
    return Math.min(1, Math.max(0, rating - (starIndex - 1)));
  });
}

export function StarRating({
  value,
  reviewCount,
  size = "md",
  showValue = true,
}: StarRatingProps) {
  if (value <= 0 && (!reviewCount || reviewCount === 0)) {
    return (
      <span className="text-sm text-fertix-muted">Brak ocen</span>
    );
  }

  const fills = getStarFills(value);
  const sizeClass = size === "sm" ? "text-sm" : "text-base";

  return (
    <div className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${sizeClass}`}>
      <span
        className="inline-flex items-center gap-0.5"
        role="img"
        aria-label={`Ocena ${value.toFixed(1)} na 5 gwiazdek`}
      >
        {fills.map((fill, i) => (
          <StarIcon key={i} fill={fill} />
        ))}
      </span>
      {showValue && (
        <span className="text-sm tabular-nums">
          <span className="font-medium text-fertix-black">{value.toFixed(1)}</span>
          <span className="text-fertix-muted"> / 5</span>
          {reviewCount !== undefined && reviewCount > 0 && (
            <span className="text-fertix-muted"> · {reviewCount} opinii</span>
          )}
        </span>
      )}
    </div>
  );
}
