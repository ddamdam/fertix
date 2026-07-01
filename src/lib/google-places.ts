import type { GoogleReview } from "./types";

const PLACE_ID_REGEX = /place_id[=:]([A-Za-z0-9_-]+)/i;
const CHIJ_REGEX = /(ChI[A-Za-z0-9_-]{20,})/;

export function extractPlaceIdFromUrl(url: string): string | null {
  const placeIdMatch = url.match(PLACE_ID_REGEX);
  if (placeIdMatch) return placeIdMatch[1];

  const chijMatch = url.match(CHIJ_REGEX);
  if (chijMatch) return chijMatch[1];

  return null;
}

interface SyncResult {
  placeId: string;
  rating: number;
  reviewCount: number;
  reviews: GoogleReview[];
}

export async function syncGoogleReviewsForCompany(input: {
  googleMapsUrl?: string;
  googlePlaceId?: string;
  name: string;
  city: string;
}): Promise<SyncResult | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  let placeId =
    input.googlePlaceId ||
    (input.googleMapsUrl
      ? extractPlaceIdFromUrl(input.googleMapsUrl)
      : null);

  if (!placeId) {
    placeId = await findPlaceIdByText(
      apiKey,
      `${input.name} ${input.city}`
    );
  }

  if (!placeId) return null;

  return fetchPlaceReviews(apiKey, placeId);
}

async function findPlaceIdByText(
  apiKey: string,
  query: string
): Promise<string | null> {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify({ textQuery: query, languageCode: "pl" }),
  });

  if (!res.ok) return null;

  const data = (await res.json()) as {
    places?: { id?: string }[];
  };

  const id = data.places?.[0]?.id;
  if (!id) return null;

  return id.startsWith("places/") ? id.replace("places/", "") : id;
}

async function fetchPlaceReviews(
  apiKey: string,
  placeId: string
): Promise<SyncResult | null> {
  const res = await fetch(
    `https://places.googleapis.com/v1/places/${placeId}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "id,rating,userRatingCount,reviews.authorAttribution.displayName,reviews.rating,reviews.text,reviews.relativePublishTimeDescription,reviews.authorAttribution.photoUri",
      },
    }
  );

  if (!res.ok) return null;

  const data = (await res.json()) as {
    id?: string;
    rating?: number;
    userRatingCount?: number;
    reviews?: {
      rating?: number;
      text?: { text?: string };
      relativePublishTimeDescription?: string;
      authorAttribution?: {
        displayName?: string;
        photoUri?: string;
      };
    }[];
  };

  const reviews: GoogleReview[] = (data.reviews ?? [])
    .filter((r) => r.rating && r.text?.text)
    .map((r) => ({
      authorName: r.authorAttribution?.displayName ?? "Anonim",
      rating: r.rating ?? 0,
      text: r.text?.text ?? "",
      relativeTime: r.relativePublishTimeDescription ?? "",
      profilePhotoUrl: r.authorAttribution?.photoUri,
    }));

  return {
    placeId: data.id?.replace("places/", "") ?? placeId,
    rating: data.rating ?? 0,
    reviewCount: data.userRatingCount ?? reviews.length,
    reviews,
  };
}
