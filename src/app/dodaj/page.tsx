import { AddCompanyForm } from "@/components/AddCompanyForm";

export default function AddCompanyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-fertix-muted">
        Dla wykonawców
      </p>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Dodaj swój profil
      </h1>
      <p className="mt-3 mb-8 text-sm leading-relaxed text-fertix-muted">
        Załóż wizytówkę w katalogu FERTIX. Wybierz kategorię, podkategorie usług
        i dodaj zdjęcia realizacji. Profil trafi do bazy testowej (localStorage).
      </p>

      <AddCompanyForm />
    </div>
  );
}
