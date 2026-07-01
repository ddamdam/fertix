"use server";

import { revalidatePath } from "next/cache";
import {
  insertCompany,
  insertContactSubmission,
  syncCompanyGoogleReviews,
} from "@/lib/companies";
import type { CompanyInsertInput } from "@/lib/types";

export async function createCompanyAction(input: CompanyInsertInput) {
  const result = await insertCompany(input);

  if (result.company) {
    revalidatePath("/");
    revalidatePath(`/firma/${result.company.id}`);
  }

  return result;
}

export async function submitContactAction(input: {
  companyId: string;
  companyName: string;
  email: string;
  phone: string;
  message: string;
}) {
  return insertContactSubmission({
    companyId: input.companyId,
    companyName: input.companyName,
    name: "",
    email: input.email,
    phone: input.phone,
    message: input.message,
  });
}

export async function syncGoogleReviewsAction(companyId: string) {
  const result = await syncCompanyGoogleReviews(companyId);

  if (result.company) {
    revalidatePath(`/firma/${companyId}`);
    revalidatePath("/");
  }

  return result;
}
