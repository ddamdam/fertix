import { MOCK_COMPANIES } from "./data";
import { rowToCompany, companyToRow } from "./normalize-company";
import { syncGoogleReviewsForCompany } from "./google-places";
import {
  createServerClient,
  isSupabaseConfigured,
} from "./supabase/client";
import type { Company, CompanyInsertInput, ContactSubmission } from "./types";

export function generateId(): string {
  return crypto.randomUUID();
}

export async function fetchAllCompanies(): Promise<Company[]> {
  const supabase = createServerClient();

  if (!supabase) {
    return MOCK_COMPANIES;
  }

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("fetchAllCompanies:", error.message);
    return MOCK_COMPANIES;
  }

  if (!data?.length) {
    return MOCK_COMPANIES;
  }

  return data.map(rowToCompany);
}

export async function fetchCompanyById(id: string): Promise<Company | null> {
  const supabase = createServerClient();

  if (!supabase) {
    return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("fetchCompanyById:", error.message);
    return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
  }

  if (!data) {
    return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
  }

  return rowToCompany(data);
}

export async function insertCompany(
  input: CompanyInsertInput
): Promise<{ company: Company | null; error?: string }> {
  const supabase = createServerClient();

  const id = generateId();
  const base: Company = {
    id,
    name: input.name,
    type: input.type,
    categoryId: input.categoryId,
    subcategoryIds: input.subcategoryIds,
    city: input.city,
    phone: input.phone,
    email: input.email,
    description: input.description,
    portfolio: input.portfolio,
    rating: 0,
    reviewCount: 0,
    verified: false,
    googleMapsUrl: input.googleMapsUrl?.trim() || undefined,
    googleReviews: [],
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (!supabase) {
    return {
      company: base,
      error: "Supabase nie jest skonfigurowany — dodaj klucze w .env.local",
    };
  }

  let company = base;

  if (input.googleMapsUrl?.trim()) {
    company = await applyGoogleSync(company);
  }

  const { error } = await supabase.from("companies").insert(companyToRow(company));

  if (error) {
    return { company: null, error: error.message };
  }

  return { company };
}

export async function syncCompanyGoogleReviews(
  companyId: string
): Promise<{ company: Company | null; error?: string }> {
  const supabase = createServerClient();
  if (!supabase) {
    return { company: null, error: "Supabase nie jest skonfigurowany" };
  }

  const existing = await fetchCompanyById(companyId);
  if (!existing) {
    return { company: null, error: "Nie znaleziono firmy" };
  }

  if (!existing.googleMapsUrl && !existing.googlePlaceId) {
    return { company: null, error: "Brak linku Google Maps" };
  }

  const updated = await applyGoogleSync(existing);

  const { error } = await supabase
    .from("companies")
    .update({
      google_place_id: updated.googlePlaceId ?? null,
      google_rating: updated.googleRating ?? null,
      google_review_count: updated.googleReviewCount ?? null,
      google_reviews: updated.googleReviews,
      google_reviews_synced_at: updated.googleReviewsSyncedAt ?? null,
    })
    .eq("id", companyId);

  if (error) {
    return { company: null, error: error.message };
  }

  return { company: updated };
}

async function applyGoogleSync(company: Company): Promise<Company> {
  const sync = await syncGoogleReviewsForCompany({
    googleMapsUrl: company.googleMapsUrl,
    googlePlaceId: company.googlePlaceId,
    name: company.name,
    city: company.city,
  });

  if (!sync) return company;

  return {
    ...company,
    googlePlaceId: sync.placeId,
    googleRating: sync.rating,
    googleReviewCount: sync.reviewCount,
    googleReviews: sync.reviews,
    googleReviewsSyncedAt: new Date().toISOString(),
  };
}

export async function insertContactSubmission(
  submission: Omit<ContactSubmission, "id" | "createdAt">
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createServerClient();

  if (!supabase) {
    console.log("Contact submission (brak Supabase):", submission);
    return { ok: true };
  }

  const { error } = await supabase.from("contact_submissions").insert({
    id: generateId(),
    company_id: submission.companyId,
    company_name: submission.companyName,
    email: submission.email,
    phone: submission.phone,
    message: submission.message,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true };
}

export { isSupabaseConfigured };
