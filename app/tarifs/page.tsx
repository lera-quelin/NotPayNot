import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Tarifs" };

const PLANS = [
  {
    name: "Gratuit",
    price: "0 €",
    period: "pour toujours",
    highlight: false,
    features: [
      "10 générations de documents par mois",
      "Assistant conversationnel",
      "Modèles de courriers courants",
    ],
    cta: "Commencer gratuitement",
  },
  {
    name: "Pro",
    price: "7,99 €",
    period: "par mois",
    highlight: true,
    features: [
      "Générations illimitées",
      "Assistant prioritaire",
      "Historique et réutilisation de vos courriers",
      "Tous les outils, y compris RGPD et litiges locatifs",
    ],
    cta: "Passer en Pro",
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-gradient-to-b from-indigo-50 to-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-extrabold">Des tarifs simples</h1>
          <p className="mt-3 text-neutral-600">
            Commencez gratuitement. Passez en Pro quand vous en avez besoin — sans engagement.
          </p>
          <div className="mt-12 grid gap-6 text-left md:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 shadow-sm ${
                  plan.highlight
                    ? "border-indigo-500 bg-white ring-2 ring-indigo-200"
                    : "border-neutral-200 bg-white"
                }`}
              >
                {plan.highlight && (
                  <p className="mb-3 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                    Le plus populaire
                  </p>
                )}
                <h2 className="text-xl font-bold">{plan.name}</h2>
                <p className="mt-2">
                  <span className="text-4xl font-extrabold">{plan.price}</span>{" "}
                  <span className="text-sm text-neutral-500">{plan.period}</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm text-neutral-600">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-indigo-600">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/inscription"
                  className={`mt-8 block rounded-full px-6 py-3 text-center font-semibold transition ${
                    plan.highlight
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90"
                      : "border border-neutral-300 text-neutral-700 hover:border-neutral-400"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-neutral-400">
            Démonstration : aucun paiement réel n&apos;est encaissé dans cette version.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
