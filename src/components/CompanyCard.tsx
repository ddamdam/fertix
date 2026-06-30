import Link from "next/link";
import Image from "next/image";
import type { Company } from "@/lib/types";
import { formatCategoryPath, getTypeLabel } from "@/lib/data";
import { StarRating } from "@/components/StarRating";

interface CompanyCardProps {
  company: Company;
}

function CardThumbnail({ company }: { company: Company }) {
  const first = company.portfolio[0];
  if (!first) return null;

  const isExternal =
    first.src.startsWith("http://") || first.src.startsWith("https://");

  return (
    <div className="relative mb-4 aspect-[16/9] border border-fertix-border">
      {isExternal ? (
        <Image
          src={first.src}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={first.src} alt="" className="h-full w-full object-cover" />
      )}
    </div>
  );
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Link
      href={`/firma/${company.id}`}
      className="group block border border-fertix-border bg-white p-5 transition-colors hover:border-fertix-black"
    >
      <CardThumbnail company={company} />

      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold leading-snug group-hover:underline sm:text-lg">
            {company.name}
          </h2>
          <p className="mt-0.5 text-sm text-fertix-muted">
            {formatCategoryPath(company.categoryId, company.subcategoryIds)} ·{" "}
            {company.city}
          </p>
        </div>
        {company.verified && (
          <span className="border border-fertix-black px-2 py-0.5 text-xs font-medium uppercase tracking-wide">
            Zweryfikowana
          </span>
        )}
      </div>

      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-fertix-muted">
        {company.description}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-fertix-border pt-3">
        {company.reviewCount > 0 ? (
          <StarRating
            value={company.rating}
            reviewCount={company.reviewCount}
            size="sm"
          />
        ) : (
          <span className="text-sm text-fertix-muted">Brak ocen</span>
        )}
        <span className="text-xs uppercase tracking-wide text-fertix-muted">
          {getTypeLabel(company.type)}
          {company.portfolio.length > 0 && (
            <> · {company.portfolio.length} zdj.</>
          )}
        </span>
      </div>
    </Link>
  );
}
