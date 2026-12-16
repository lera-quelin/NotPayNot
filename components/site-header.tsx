import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-sm text-white">
            VD
          </span>
          VosDroits
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-600 md:flex">
          <Link href="/#outils" className="hover:text-neutral-900">
            Outils
          </Link>
          <Link href="/tarifs" className="hover:text-neutral-900">
            Tarifs
          </Link>
          <Link href="/#faq" className="hover:text-neutral-900">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/connexion" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90"
          >
            Essayer gratuitement
          </Link>
        </div>
      </div>
    </header>
  );
}
