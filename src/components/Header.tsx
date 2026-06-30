import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-fertix-border bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-xl font-bold tracking-[0.2em] text-fertix-black transition-opacity hover:opacity-70 sm:text-2xl"
        >
          FERTIX
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm text-fertix-muted transition-colors hover:text-fertix-black"
          >
            Katalog
          </Link>
          <Link
            href="/dodaj"
            className="border border-fertix-black bg-fertix-black px-3 py-1.5 text-sm text-white transition-colors hover:bg-transparent hover:text-fertix-black sm:px-4 sm:py-2"
          >
            Dodaj firmę
          </Link>
        </nav>
      </div>
    </header>
  );
}
