"use client";

import { useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Un site e-commerce ne m'a pas remboursé un article retourné, que faire ?",
  "Ma salle de sport continue de me prélever après ma résiliation.",
  "J'ai reçu une amende de stationnement que je conteste, aide-moi.",
];

export function AssistantChat({ configured }: { configured: boolean }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    });
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || streaming) return;

    const history = [...messages, { role: "user" as const, content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);
    scrollToBottom();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!response.ok || !response.body) {
        throw new Error("réponse invalide");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistant = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistant += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: assistant }]);
        scrollToBottom();
      }
    } catch {
      setMessages([
        ...history,
        {
          role: "assistant",
          content: "Désolé, une erreur est survenue. Réessayez dans un instant.",
        },
      ]);
    } finally {
      setStreaming(false);
    }
  }

  return (
    <div className="flex h-[calc(100vh-9rem)] flex-col rounded-2xl border border-neutral-200 bg-white">
      <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-6">
        {messages.length === 0 && (
          <div className="mx-auto max-w-lg pt-10 text-center">
            <p className="text-4xl">💬</p>
            <h2 className="mt-3 text-lg font-bold">Comment puis-je vous aider ?</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Décrivez votre problème en langage courant : réclamation, résiliation, amende,
              litige de bail, données personnelles…
            </p>
            {!configured && (
              <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-xs text-amber-800">
                L&apos;assistant IA n&apos;est pas encore connecté. Renseignez{" "}
                <code>LLM_BASE_URL</code>, <code>LLM_API_KEY</code> et <code>LLM_MODEL</code>{" "}
                dans le fichier <code>.env</code> (voir README).
              </p>
            )}
            <div className="mt-6 space-y-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="block w-full rounded-xl border border-neutral-200 px-4 py-3 text-left text-sm text-neutral-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                message.role === "user"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
                  : "bg-neutral-100 text-neutral-800"
              }`}
            >
              {message.content || (streaming ? "…" : "")}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
        className="border-t border-neutral-200 p-4"
      >
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Écrivez votre message…"
            disabled={streaming}
            className="flex-1 rounded-full border border-neutral-300 px-5 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
          >
            Envoyer
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-neutral-400">
          Informations juridiques générales — pas un conseil juridique personnalisé.
        </p>
      </form>
    </div>
  );
}
