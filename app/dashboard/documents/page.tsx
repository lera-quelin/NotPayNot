import { getCurrentUser, listLetters } from "@/lib/data";

export default async function DocumentsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const letters = await listLetters(user.id);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-extrabold">Mes documents</h1>
      <p className="mt-2 text-neutral-600">
        Tous les courriers générés avec vos outils, prêts à être relus, copiés et envoyés.
      </p>

      {letters.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 p-10 text-center text-neutral-500">
          <p className="text-3xl">📭</p>
          <p className="mt-3">Aucun document pour le moment.</p>
          <p className="mt-1 text-sm">
            Commencez par un outil ou par l&apos;assistant pour générer votre premier courrier.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {letters.map((letter) => (
            <details key={letter.id} className="rounded-2xl border border-neutral-200 bg-white">
              <summary className="flex cursor-pointer items-center justify-between px-5 py-4">
                <span className="font-semibold">{letter.title}</span>
                <span className="text-sm text-neutral-400">
                  {new Date(letter.createdAt).toLocaleString("fr-FR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </summary>
              <div className="border-t border-neutral-100 px-5 py-4">
                <pre className="max-h-96 overflow-y-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-800">
                  {letter.content}
                </pre>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
