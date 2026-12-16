import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TOOLS } from "@/lib/tools";

const BENEFITS = [
  {
    icon: "💸",
    title: "Récupérez votre argent",
    text: "Réclamations, remboursements, indemnités : l'IA prépare les courriers qui font bouger les lignes.",
  },
  {
    icon: "⏱️",
    title: "Économisez votre temps",
    text: "Des lettres prêtes à envoyer en quelques minutes, au lieu d'heures de recherche et de rédaction.",
  },
  {
    icon: "🛡️",
    title: "Protégez votre vie privée",
    text: "Exercez vos droits RGPD : suppression de comptes, opposition au démarchage, accès à vos données.",
  },
];

const FAQ = [
  {
    q: "VosDroits est-il un cabinet d'avocats ?",
    a: "Non. VosDroits fournit des informations juridiques générales et des outils d'auto-assistance. Nous ne représentons personne et ne donnons pas de conseil juridique personnalisé.",
  },
  {
    q: "Comment fonctionne l'assistant ?",
    a: "Vous décrivez votre situation en langage courant. L'IA identifie vos droits, les démarches à faire et rédige le courrier adapté, que vous pouvez relire, ajuster et envoyer.",
  },
  {
    q: "Mes données sont-elles protégées ?",
    a: "L'analyse tourne côté serveur et seuls les échanges nécessaires à la génération des documents transitent par le fournisseur de modèle configuré. N'entrez jamais d'informations bancaires ou de pièces d'identité.",
  },
  {
    q: "Est-ce que ça marche dans tous les litiges ?",
    a: "Non, et aucun outil ne peut le garantir. VosDroits couvre les litiges de consommation courants en France. Pour un dossier lourd ou urgent, consultez un avocat ou une association de consommateurs.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white">
          <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
            <p className="mb-4 inline-block rounded-full border border-indigo-200 bg-white px-4 py-1 text-xs font-semibold tracking-wide text-indigo-700 uppercase">
              Depuis 2025 · 100 % pensé pour les consommateurs
            </p>
            <h1 className="mx-auto max-w-3xl bg-gradient-to-r from-indigo-700 via-violet-700 to-indigo-700 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
              L&apos;IA qui se bat pour vous
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600">
              VosDroits utilise l&apos;intelligence artificielle pour vous aider à affronter les
              grandes entreprises, protéger votre vie privée, récupérer de l&apos;argent et venir à
              bout de la bureaucratie.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/inscription"
                className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
              >
                Commencer maintenant
              </Link>
              <Link
                href="#outils"
                className="rounded-full border border-neutral-300 px-8 py-3 text-base font-semibold text-neutral-700 transition hover:border-neutral-400"
              >
                Découvrir les outils
              </Link>
            </div>
            <p className="mt-6 text-xs text-neutral-400">
              Sans carte bancaire · Annulable à tout moment
            </p>
          </div>
        </section>

        <section className="border-y border-neutral-200 bg-white py-6">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-4 text-sm font-semibold text-neutral-400 uppercase">
            <span>Pressée d&apos;essayer ?</span>
            <span>Réclamation en 3 minutes</span>
            <span>Résiliation sans stress</span>
            <span>Amende contestée</span>
            <span>Données supprimées</span>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-10 md:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
                  {b.icon}
                </div>
                <h2 className="mt-4 text-lg font-bold">{b.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="outils" className="bg-neutral-50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-3xl font-extrabold">
              Des outils qui vous rendent votre pouvoir
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-600">
              Chaque outil transforme votre situation en un courrier ferme, argumenté et prêt à
              envoyer.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/dashboard/outils/${tool.slug}`}
                  className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                >
                  <div className="text-3xl">{tool.icon}</div>
                  <h3 className="mt-4 font-bold group-hover:text-indigo-700">{tool.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{tool.tagline}</p>
                  <p className="mt-4 text-sm font-semibold text-indigo-600">{tool.cta} →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-14 text-center text-white">
            <h2 className="text-3xl font-extrabold">Arrêtez de subir, commencez à réclamer</h2>
            <p className="mx-auto mt-3 max-w-xl text-indigo-100">
              Créez votre compte gratuit et laissez l&apos;assistant préparer votre premier courrier
              dès aujourd&apos;hui.
            </p>
            <Link
              href="/inscription"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-indigo-700 shadow transition hover:bg-indigo-50"
            >
              Créer mon compte
            </Link>
          </div>
        </section>

        <section id="faq" className="bg-neutral-50 py-20">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-center text-3xl font-extrabold">Questions fréquentes</h2>
            <div className="mt-10 space-y-4">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-neutral-200 bg-white p-5"
                >
                  <summary className="cursor-pointer font-semibold group-open:text-indigo-700">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
