"use client";

import Link from "next/link";
import { useState } from "react";
import type { ConsumerTool } from "@/lib/tools";

export function ToolForm({ tool }: { tool: ConsumerTool }) {
  const [letter, setLetter] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    setLetter(null);

    const form = new FormData(event.currentTarget);
    const values: Record<string, string> = {};
    for (const field of tool.fields) {
      values[field.name] = String(form.get(field.name) ?? "");
    }

    try {
      const response = await fetch(`/api/tools/${tool.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => null)) as {
        letter?: { content: string };
        error?: string;
      } | null;
      if (!response.ok || !data?.letter) {
        setError(data?.error ?? "La génération a échoué.");
      } else {
        setLetter(data.letter.content);
      }
    } catch {
      setError("Impossible de contacter le serveur. Réessayez.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={handleSubmit} className="space-y-4">
        {tool.fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-1 block text-sm font-medium">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={field.name}
                name={field.name}
                rows={5}
                required
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
              />
            ) : (
              <input
                id={field.name}
                name={field.name}
                required
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
              />
            )}
          </div>
        ))}

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Génération en cours…" : tool.cta}
        </button>

        <p className="text-xs text-neutral-400">
          Ne saisissez jamais de coordonnées bancaires ni de numéros de pièce d&apos;identité.
        </p>
      </form>

      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
        {letter === null && !pending && (
          <p className="text-sm text-neutral-400">
            Le document généré apparaîtra ici. Relisez-le toujours avant de l&apos;envoyer.
          </p>
        )}
        {pending && <p className="animate-pulse text-sm text-neutral-500">Rédaction…</p>}
        {letter && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold text-green-700">✓ Document prêt</p>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(letter)}
                className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-semibold hover:border-neutral-400"
              >
                Copier
              </button>
            </div>
            <pre className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-800">
              {letter}
            </pre>
            <Link
              href="/dashboard/documents"
              className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Retrouver ce document →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
