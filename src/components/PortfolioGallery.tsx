"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioPhoto } from "@/lib/types";
import { getSubcategoryLabel } from "@/lib/categories";

interface PortfolioGalleryProps {
  portfolio: PortfolioPhoto[];
  subcategoryIds: string[];
}

function isExternalSrc(src: string): boolean {
  return src.startsWith("http://") || src.startsWith("https://");
}

function PhotoItem({ photo }: { photo: PortfolioPhoto }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center border border-fertix-border bg-fertix-white text-xs text-fertix-muted">
        Brak podglądu
      </div>
    );
  }

  if (isExternalSrc(photo.src)) {
    return (
      <div className="relative aspect-[4/3] border border-fertix-border">
        <Image
          src={photo.src}
          alt={photo.caption ?? "Zdjęcie realizacji"}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] border border-fertix-border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.caption ?? "Zdjęcie realizacji"}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function PortfolioGallery({
  portfolio,
  subcategoryIds,
}: PortfolioGalleryProps) {
  const grouped = subcategoryIds
    .map((subcategoryId) => ({
      subcategoryId,
      label: getSubcategoryLabel(subcategoryId),
      photos: portfolio.filter((p) => p.subcategoryId === subcategoryId),
    }))
    .filter((group) => group.photos.length > 0);

  if (grouped.length === 0) return null;

  return (
    <section className="mt-10 border-t border-fertix-border pt-10">
      <h2 className="mb-6 text-sm font-medium uppercase tracking-wide">
        Portfolio realizacji
      </h2>

      <div className="space-y-8">
        {grouped.map((group) => (
          <div key={group.subcategoryId}>
            <h3 className="mb-3 text-sm font-medium">{group.label}</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.photos.map((photo) => (
                <li key={photo.id}>
                  <PhotoItem photo={photo} />
                  {photo.caption && (
                    <p className="mt-1.5 text-xs text-fertix-muted">
                      {photo.caption}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
