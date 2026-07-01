import Link from "next/link";
import Image from "next/image";
import type { Company } from "@/lib/types";
import { formatCategoryPath, getTypeLabel } from "@/lib/data";
import { getDisplayRating } from "@/lib/normalize-company";
import { StarRating } from "@/components/StarRating";
import { LocationLabel } from "@/components/LocationLabel";
import { VerifiedBadge } from "@/components/VerifiedBadge";

interface CompanyCardProps {
  company: Company;
  variant?: "grid" | "list";
}

function CardThumbnail({
  company,
  variant,
}: {
  company: Company;
  variant: "grid" | "list";
}) {
  const first = company.portfolio[0];
  if (!first) return null;

  const isExternal =
    first.src.startsWith("http://") || first.src.startsWith("https://");

  const gridClass = "relative mb-4 aspect-[16/9] border border-fertix-border";
  const listClass =
    "relative h-28 w-full shrink-0 border border-fertix-border sm:h-32 sm:w-40";

  return (
    <div className={variant === "list" ? listClass : gridClass}>
      {isExternal ? (
        <Image
          src={first.src}
          alt=""
          fill
          className="object-cover"
          sizes={
            variant === "list"
              ? "160px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={first.src} alt="" className="h-full w-full object-cover" />
      )}
    </div>
  );
}

function CardMeta({ company }: { company: Company }) {
  const display = getDisplayRating(company);

  return (
    <>
      <div className="mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold leading-snug group-hover:underline sm:text-lg">
            {company.name}
          </h2>
          {company.verified && (
            <VerifiedBadge size="sm" showLabel={false} />
          )}
        </div>
        <p className="mt-0.5 text-sm text-fertix-muted">
          {formatCategoryPath(company.categoryId, company.subcategoryIds)}
          <span className="mx-1.5 text-fertix-border">·</span>
          <LocationLabel city={company.city} />
        </p>
      </div>

      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-fertix-muted">
        {company.description}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-fertix-border pt-3">
        {display.reviewCount > 0 ? (
          <StarRating
            value={display.rating}
            reviewCount={display.reviewCount}
            size="sm"
          />
        ) : (
          <span className="text-sm text-fertix-muted">Brak ocen</span>
        )}
        <span className="text-xs uppercase tracking-wide text-fertix-muted">
          {getTypeLabel(company.type)}
          {display.source === "google" && " · Google"}
          {company.portfolio.length > 0 && (
            <> · {company.portfolio.length} zdj.</>
          )}
        </span>
      </div>
    </>
  );
}

export function CompanyCard({ company, variant = "grid" }: CompanyCardProps) {
  if (variant === "list") {
    return (
      <Link
        href={`/firma/${company.id}`}
        className="group flex flex-col gap-4 border border-fertix-border bg-white p-4 transition-colors hover:border-fertix-black sm:flex-row sm:items-stretch sm:p-5"
      >
        <CardThumbnail company={company} variant="list" />
        <div className="flex min-w-0 flex-1 flex-col">
          <CardMeta company={company} />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/firma/${company.id}`}
      className="group block h-full border border-fertix-border bg-white p-5 transition-colors hover:border-fertix-black"
    >
      <CardThumbnail company={company} variant="grid" />
      <CardMeta company={company} />
    </Link>
  );
}
