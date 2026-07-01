import { Catalog } from "@/components/Catalog";
import { fetchAllCompanies } from "@/lib/companies";

export default async function HomePage() {
  const companies = await fetchAllCompanies();

  return (
    <>
      <section className="border-b border-fertix-border">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-fertix-muted">
            Katalog wykonawców
          </p>
          <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Znajdź fachowca w swojej okolicy
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-fertix-muted sm:text-base">
            Remonty, hydraulika, elektryka, montaż drzwi — przeglądaj profile
            według kategorii i podkategorii, oglądaj portfolio i kontaktuj się
            bezpośrednio.
          </p>
        </div>
      </section>

      <Catalog initialCompanies={companies} />
    </>
  );
}
