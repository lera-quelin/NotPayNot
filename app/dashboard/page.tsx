import Link from "next/link";
import { getCurrentUser, listLetters } from "@/lib/data";
import { TOOLS } from "@/lib/tools";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const letters = await listLetters(user.id);
  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-extrabold">Bonjour {firstName} 👋</h1>
      <p className="mt-2 text-neutral-600">
        Que voulez-vous régler aujourd&apos;hui ? Décrivez votre problème à l&apos;assistant ou
        choisissez un outil.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <p className="text-3xl font-extrabold text-indigo-600">{letters.length}</p>
          <p className="mt-1 text-sm text-neutral-500">document(s) générés</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <p className="text-3xl font-extrabold text-indigo-600">{TOOLS.length}</p>
          <p className="mt-1 text-sm text-neutral-500">outils disponibles</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <p className="text-3xl font-extrabold text-indigo-600">7 j</p>
          <p className="mt-1 text-sm text-neutral-500">délai moyen de réponse constaté</p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/dashboard/assistant"
          className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow transition hover:opacity-95"
        >
          <p className="text-2xl">💬</p>
          <p className="mt-2 font-bold">Parler à l&apos;assistant</p>
          <p className="mt-1 text-sm text-indigo-100">
            Décrivez votre litige, il vous guide étape par étape.
          </p>
        </Link>
        {TOOLS.slice(0, 4).map((tool) => (
          <Link
            key={tool.slug}
            href={`/dashboard/outils/${tool.slug}`}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-sm"
          >
            <p className="text-2xl">{tool.icon}</p>
            <p className="mt-2 font-bold">{tool.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{tool.tagline}</p>
          </Link>
        ))}
      </div>

      {letters.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Documents récents</h2>
            <Link href="/dashboard/documents" className="text-sm font-semibold text-indigo-600 hover:underline">
              Tout voir →
            </Link>
          </div>
          <ul className="divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white">
            {letters.slice(0, 5).map((letter) => (
              <li key={letter.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="font-medium">{letter.title}</span>
                <span className="text-neutral-400">
                  {new Date(letter.createdAt).toLocaleDateString("fr-FR")}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
