import Link from "next/link";
import { CompanyProfile } from "@/components/CompanyProfile";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CompanyPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/"
        className="mb-8 inline-block text-sm text-fertix-muted transition-colors hover:text-fertix-black"
      >
        ← Wróć do katalogu
      </Link>

      <CompanyProfile id={id} />
    </div>
  );
}
