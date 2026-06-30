import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-fertix-muted">
        404
      </p>
      <h1 className="mt-3 text-2xl font-bold">Nie znaleziono</h1>
      <p className="mt-2 text-sm text-fertix-muted">
        Ten profil nie istnieje lub został usunięty.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block border border-fertix-black px-6 py-2.5 text-sm transition-colors hover:bg-fertix-black hover:text-white"
      >
        Wróć do katalogu
      </Link>
    </div>
  );
}
