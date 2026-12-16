import Link from "next/link";
import { TOOLS } from "@/lib/tools";

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-extrabold">Outils</h1>
      <p className="mt-2 text-neutral-600">
        Choisissez un outil, remplissez quelques champs, et récupérez un courrier prêt à envoyer.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {TOOLS.map((tool) => (
          <Link
            key={tool.slug}
            href={`/dashboard/outils/${tool.slug}`}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-sm"
          >
            <p className="text-2xl">{tool.icon}</p>
            <p className="mt-3 font-bold">{tool.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{tool.tagline}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
