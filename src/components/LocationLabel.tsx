interface LocationLabelProps {
  city: string;
  className?: string;
}

export function LocationLabel({ city, className = "" }: LocationLabelProps) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <span aria-hidden className="text-[0.9em] leading-none">
        📍
      </span>
      <span>{city}</span>
    </span>
  );
}
