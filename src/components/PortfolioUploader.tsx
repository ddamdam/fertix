"use client";

import { useRef, useState } from "react";
import type { PortfolioPhoto } from "@/lib/types";
import { getSubcategoryLabel, getSubcategoriesForCategory } from "@/lib/categories";
import { processImageFile } from "@/lib/image-utils";
import { generateId } from "@/lib/companies";

const MAX_PHOTOS_PER_SUBCATEGORY = 6;

interface PortfolioUploaderProps {
  categoryId: string;
  subcategoryIds: string[];
  portfolio: PortfolioPhoto[];
  onPortfolioChange: (portfolio: PortfolioPhoto[]) => void;
}

const fieldClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

export function PortfolioUploader({
  categoryId,
  subcategoryIds,
  portfolio,
  onPortfolioChange,
}: PortfolioUploaderProps) {
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState<string | null>(null);

  const subcategories = getSubcategoriesForCategory(categoryId).filter((s) =>
    subcategoryIds.includes(s.id)
  );

  async function handleFiles(subcategoryId: string, files: FileList | null) {
    if (!files || files.length === 0) return;

    setError("");
    const existing = portfolio.filter((p) => p.subcategoryId === subcategoryId);
    const remaining = MAX_PHOTOS_PER_SUBCATEGORY - existing.length;

    if (remaining <= 0) {
      setError(`Max ${MAX_PHOTOS_PER_SUBCATEGORY} zdjęć na podkategorię.`);
      return;
    }

    const toProcess = Array.from(files).slice(0, remaining);
    setProcessing(subcategoryId);

    try {
      const newPhotos: PortfolioPhoto[] = [];

      for (const file of toProcess) {
        const src = await processImageFile(file);
        newPhotos.push({
          id: generateId(),
          subcategoryId,
          src,
        });
      }

      onPortfolioChange([...portfolio, ...newPhotos]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Błąd przetwarzania zdjęcia.");
    } finally {
      setProcessing(null);
      const input = fileRefs.current[subcategoryId];
      if (input) input.value = "";
    }
  }

  function removePhoto(photoId: string) {
    onPortfolioChange(portfolio.filter((p) => p.id !== photoId));
  }

  function updateCaption(photoId: string, caption: string) {
    onPortfolioChange(
      portfolio.map((p) => (p.id === photoId ? { ...p, caption } : p))
    );
  }

  if (subcategoryIds.length === 0) {
    return (
      <p className="text-sm text-fertix-muted">
        Wybierz co najmniej jedną podkategorię, aby dodać zdjęcia portfolio.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {subcategories.map((sub) => {
        const photos = portfolio.filter((p) => p.subcategoryId === sub.id);

        return (
          <div
            key={sub.id}
            className="border border-fertix-border p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-medium">
                {getSubcategoryLabel(sub.id)}
              </h3>
              <span className="text-xs text-fertix-muted">
                {photos.length}/{MAX_PHOTOS_PER_SUBCATEGORY} zdjęć
              </span>
            </div>

            {photos.length > 0 && (
              <ul className="mb-4 space-y-3">
                {photos.map((photo) => (
                  <li
                    key={photo.id}
                    className="flex flex-col gap-2 border border-fertix-border p-3 sm:flex-row sm:items-start"
                  >
                    <div className="relative h-20 w-full shrink-0 overflow-hidden border border-fertix-border sm:h-16 sm:w-24">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={photo.caption ?? ""}
                        onChange={(e) =>
                          updateCaption(photo.id, e.target.value)
                        }
                        placeholder="Opis zdjęcia (opcjonalnie)"
                        className={fieldClass}
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="text-xs text-fertix-muted underline-offset-2 hover:text-fertix-black hover:underline"
                      >
                        Usuń zdjęcie
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <input
              ref={(el) => {
                fileRefs.current[sub.id] = el;
              }}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              id={`photo-${sub.id}`}
              onChange={(e) => handleFiles(sub.id, e.target.files)}
              disabled={
                processing === sub.id ||
                photos.length >= MAX_PHOTOS_PER_SUBCATEGORY
              }
            />
            <label
              htmlFor={`photo-${sub.id}`}
              className={`inline-block border border-fertix-border px-4 py-2 text-sm transition-colors ${
                processing === sub.id ||
                photos.length >= MAX_PHOTOS_PER_SUBCATEGORY
                  ? "cursor-not-allowed text-fertix-muted"
                  : "cursor-pointer hover:border-fertix-black"
              }`}
            >
              {processing === sub.id ? "Przetwarzanie…" : "Dodaj zdjęcia"}
            </label>
          </div>
        );
      })}

      {error && (
        <p className="text-sm text-fertix-accent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
