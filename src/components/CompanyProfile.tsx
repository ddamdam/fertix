"use client";

import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { GoogleReviews } from "@/components/GoogleReviews";
import { SyncGoogleButton } from "@/components/SyncGoogleButton";
import { StarRating } from "@/components/StarRating";
import { LocationLabel } from "@/components/LocationLabel";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import type { Company } from "@/lib/types";
import {
  formatCategoryPath,
  getSubcategoryLabel,
  getTypeLabel,
} from "@/lib/data";
import { getDisplayRating } from "@/lib/normalize-company";

interface CompanyProfileProps {
  company: Company;
}

export function CompanyProfile({ company: c }: CompanyProfileProps) {
  const display = getDisplayRating(c);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="mb-6 flex flex-wrap items-start gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {c.name}
              </h1>
              {c.verified && <VerifiedBadge size="md" />}
            </div>
            {display.reviewCount > 0 && (
              <div className="mt-2">
                <StarRating
                  value={display.rating}
                  reviewCount={display.reviewCount}
                  size="md"
                />
                {display.source === "google" && (
                  <p className="mt-1 text-xs text-fertix-muted">
                    Ocena z Google Maps
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <dl className="mb-8 space-y-3 border-b border-fertix-border pb-8 text-sm">
          <div className="flex gap-2">
            <dt className="w-28 shrink-0 text-fertix-muted">Kategoria</dt>
            <dd>{formatCategoryPath(c.categoryId, c.subcategoryIds)}</dd>
          </div>
          {c.subcategoryIds.length > 0 && (
            <div className="flex gap-2">
              <dt className="w-28 shrink-0 text-fertix-muted">Usługi</dt>
              <dd className="flex flex-wrap gap-1.5">
                {c.subcategoryIds.map((subId) => (
                  <span
                    key={subId}
                    className="border border-fertix-border px-2 py-0.5 text-xs"
                  >
                    {getSubcategoryLabel(subId)}
                  </span>
                ))}
              </dd>
            </div>
          )}
          <div className="flex gap-2">
            <dt className="w-28 shrink-0 text-fertix-muted">Typ</dt>
            <dd>{getTypeLabel(c.type)}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-28 shrink-0 text-fertix-muted">Lokalizacja</dt>
            <dd>
              <LocationLabel city={c.city} />
            </dd>
          </div>
          {c.googleMapsUrl && (
            <div className="flex gap-2">
              <dt className="w-28 shrink-0 text-fertix-muted">Google Maps</dt>
              <dd>
                <a
                  href={c.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fertix-black underline-offset-2 hover:underline"
                >
                  Zobacz na mapie →
                </a>
              </dd>
            </div>
          )}
        </dl>

        <section>
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wide">
            Opis
          </h2>
          <p className="text-sm leading-relaxed text-fertix-muted sm:text-base">
            {c.description}
          </p>
        </section>

        <PortfolioGallery
          portfolio={c.portfolio}
          subcategoryIds={c.subcategoryIds}
          categoryId={c.categoryId}
        />

        <GoogleReviews company={c} />

        {c.googleMapsUrl && (
          <div className="mt-4">
            <SyncGoogleButton companyId={c.id} />
          </div>
        )}
      </div>

      <aside className="lg:col-span-2">
        <div className="border border-fertix-border p-6 lg:sticky lg:top-6">
          <h2 className="mb-1 text-sm font-medium uppercase tracking-wide">
            Kontakt
          </h2>

          <div className="mb-6 space-y-2 border-b border-fertix-border pb-6">
            <p>
              <a
                href={`tel:${c.phone.replace(/\s/g, "")}`}
                className="text-lg font-medium tabular-nums transition-opacity hover:opacity-70"
              >
                {c.phone}
              </a>
            </p>
            {c.email && (
              <p>
                <a
                  href={`mailto:${c.email}`}
                  className="text-sm text-fertix-muted transition-colors hover:text-fertix-black"
                >
                  {c.email}
                </a>
              </p>
            )}
          </div>

          <h3 className="mb-4 text-sm font-medium">Formularz zapytania</h3>
          <ContactForm company={c} />
        </div>
      </aside>
    </div>
  );
}

export function CompanyNotFound() {
  return (
    <div className="py-12 text-center">
      <p className="text-sm text-fertix-muted">
        Ten profil nie istnieje lub został usunięty.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block border border-fertix-black px-6 py-2.5 text-sm transition-colors hover:bg-fertix-black hover:text-white"
      >
        Wróć do katalogu
      </Link>
    </div>
  );
}
