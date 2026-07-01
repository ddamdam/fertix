"use client";

import { StarRating } from "@/components/StarRating";
import type { Company } from "@/lib/types";

interface GoogleReviewsProps {
  company: Company;
}

export function GoogleReviews({ company }: GoogleReviewsProps) {
  const hasLink = Boolean(company.googleMapsUrl);
  const hasReviews = (company.googleReviews?.length ?? 0) > 0;

  if (!hasLink && !hasReviews) return null;

  return (
    <section className="mt-10 border-t border-fertix-border pt-10">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wide">
            📍 Opinie Google
          </h2>
          {company.googleRating && company.googleReviewCount ? (
            <div className="mt-2">
              <StarRating
                value={company.googleRating}
                reviewCount={company.googleReviewCount}
                size="sm"
              />
              <p className="mt-1 text-xs text-fertix-muted">
                Źródło: Google Maps
                {company.googleReviewsSyncedAt && (
                  <> · zsynchronizowano{" "}
                    {new Date(company.googleReviewsSyncedAt).toLocaleDateString(
                      "pl-PL"
                    )}
                  </>
                )}
              </p>
            </div>
          ) : null}
        </div>

        {hasLink && (
          <a
            href={company.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-fertix-border px-3 py-2 text-xs transition-colors hover:border-fertix-black"
          >
            Otwórz w Google Maps →
          </a>
        )}
      </div>

      {hasReviews ? (
        <ul className="space-y-4">
          {company.googleReviews?.map((review, i) => (
            <li
              key={`${review.authorName}-${i}`}
              className="border border-fertix-border p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium">{review.authorName}</span>
                <span className="text-xs tabular-nums text-fertix-muted">
                  {review.rating.toFixed(1)} ★ · {review.relativeTime}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-fertix-muted">
                {review.text}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-fertix-muted">
          {hasLink
            ? "Opinie nie zostały jeszcze zsynchronizowane. Dodaj GOOGLE_PLACES_API_KEY w .env.local, aby pobrać je automatycznie."
            : "Brak opinii Google."}
        </p>
      )}
    </section>
  );
}
