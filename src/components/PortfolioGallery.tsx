"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { PortfolioPhoto } from "@/lib/types";
import {
  getCategoryById,
  getCategoryEmoji,
  getSubcategoryById,
  getSubcategoryLabel,
} from "@/lib/categories";

interface PortfolioGalleryProps {
  portfolio: PortfolioPhoto[];
  subcategoryIds: string[];
  categoryId: string;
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
      <div className="relative aspect-[4/3] border border-fertix-border bg-fertix-white">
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
    <div className="relative aspect-[4/3] border border-fertix-border bg-fertix-white">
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
  categoryId,
}: PortfolioGalleryProps) {
  const tabs = useMemo(() => {
    const groups = subcategoryIds
      .map((subcategoryId) => ({
        subcategoryId,
        label: getSubcategoryLabel(subcategoryId),
        emoji:
          getSubcategoryById(subcategoryId)?.category.id === categoryId
            ? getCategoryEmoji(categoryId)
            : getCategoryEmoji(
                getSubcategoryById(subcategoryId)?.category.id ?? categoryId
              ),
        photos: portfolio.filter((p) => p.subcategoryId === subcategoryId),
      }))
      .filter((g) => g.photos.length > 0);

    if (groups.length === 0) return [];

    return [
      {
        id: "all",
        label: "Wszystkie",
        emoji: getCategoryEmoji(categoryId),
        photos: portfolio,
      },
      ...groups.map((g) => ({
        id: g.subcategoryId,
        label: g.label,
        emoji: g.emoji,
        photos: g.photos,
      })),
    ];
  }, [portfolio, subcategoryIds, categoryId]);

  const [activeTab, setActiveTab] = useState("all");

  const activeGroup =
    tabs.find((t) => t.id === activeTab) ?? tabs[0];

  if (tabs.length === 0) return null;

  const categoryLabel = getCategoryById(categoryId)?.label;

  return (
    <section className="mt-10 border-t border-fertix-border pt-10">
      <h2 className="mb-1 text-sm font-medium uppercase tracking-wide">
        🖼️ Galeria realizacji
      </h2>
      {categoryLabel && (
        <p className="mb-4 text-sm text-fertix-muted">
          {getCategoryEmoji(categoryId)} {categoryLabel}
        </p>
      )}

      <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 scroll-smooth">
        {tabs.map((tab) => {
          const active = tab.id === (activeGroup?.id ?? "all");
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-1.5 border px-3 py-2 text-xs transition-colors ${
                active
                  ? "border-fertix-black bg-fertix-black text-white"
                  : "border-fertix-border bg-white hover:border-fertix-black"
              }`}
              aria-pressed={active}
            >
              <span aria-hidden>{tab.emoji}</span>
              <span>{tab.label}</span>
              <span
                className={`tabular-nums ${
                  active ? "text-white/70" : "text-fertix-muted"
                }`}
              >
                ({tab.photos.length})
              </span>
            </button>
          );
        })}
      </div>

      {activeGroup && activeGroup.photos.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeGroup.photos.map((photo) => (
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
      ) : (
        <p className="text-sm text-fertix-muted">Brak zdjęć w tej kategorii.</p>
      )}
    </section>
  );
}
