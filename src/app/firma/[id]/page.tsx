import Link from "next/link";
import { CompanyProfile, CompanyNotFound } from "@/components/CompanyProfile";
import { fetchCompanyById } from "@/lib/companies";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CompanyPage({ params }: PageProps) {
  const { id } = await params;
  const company = await fetchCompanyById(id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/"
        className="mb-8 inline-block text-sm text-fertix-muted transition-colors hover:text-fertix-black"
      >
        ← Wróć do katalogu
      </Link>

      {company ? <CompanyProfile company={company} /> : <CompanyNotFound />}
    </div>
  );
}
