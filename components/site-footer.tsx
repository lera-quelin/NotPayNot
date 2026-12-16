import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold">VosDroits</p>
            <p className="mt-2 text-sm text-neutral-500">
              L&apos;assistant IA qui vous aide à récupérer votre temps, votre argent et votre
              pouvoir face aux grandes organisations.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Produit</p>
            <ul className="mt-2 space-y-1 text-neutral-500">
              <li>
                <Link href="/#outils" className="hover:text-neutral-900">
                  Outils
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="hover:text-neutral-900">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="/dashboard/assistant" className="hover:text-neutral-900">
                  Assistant
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Informations</p>
            <ul className="mt-2 space-y-1 text-neutral-500">
              <li>Conditions générales</li>
              <li>Politique de confidentialité</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          VosDroits n&apos;est pas un cabinet d&apos;avocats et ne fournit pas de consultation
          juridique. La plateforme propose des informations juridiques générales et des outils
          d&apos;auto-assistance. Les résultats ne sont pas garantis et dépendent de votre
          situation. Pour un litige important, consultez un professionnel du droit.
        </div>
        <p className="mt-6 text-center text-xs text-neutral-400">
          © 2025 VosDroits — Projet de démonstration.
        </p>
      </div>
    </footer>
  );
}
