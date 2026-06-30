import type { Company, ContactSubmission } from "./types";
import { MOCK_COMPANIES } from "./data";
import { normalizeCompany } from "./normalize-company";

const COMPANIES_KEY = "fertix_companies";
const CONTACTS_KEY = "fertix_contacts";

function readStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function getAllCompanies(): Company[] {
  const local = readStorage<Company>(COMPANIES_KEY).map(normalizeCompany);
  const localIds = new Set(local.map((c) => c.id));
  const mock = MOCK_COMPANIES.filter((c) => !localIds.has(c.id));
  return [...local, ...mock];
}

export function getCompanyByIdFromAll(id: string): Company | undefined {
  return getAllCompanies().find((c) => c.id === id);
}

export function saveCompany(company: Company): void {
  const existing = readStorage<Company>(COMPANIES_KEY);
  writeStorage(COMPANIES_KEY, [normalizeCompany(company), ...existing]);
}

export function saveContactSubmission(submission: ContactSubmission): void {
  const existing = readStorage<ContactSubmission>(CONTACTS_KEY);
  writeStorage(CONTACTS_KEY, [submission, ...existing]);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
