import { getCurrentUser } from "@/lib/data";
import { streamChatCompletion, type ChatMessage } from "@/lib/llm";

const ASSISTANT_SYSTEM_PROMPT = `Tu es l'assistant de VosDroits, une plateforme d'aide aux consommateurs en France.
Ton rôle : aider les particuliers à défendre leurs droits de consommation — réclamations, résiliations, amendes, litiges de bail, données personnelles.
Règles :
- Tu fournis des informations juridiques générales et de l'aide à la rédaction, jamais un conseil juridique personnalisé. Rappelle-le brièvement quand le sujet devient sensible (justice, avocat).
- Appuie-toi sur le droit français et européen (Code de la consommation, RGPD, Code civil) et cite les principes plutôt que des numéros d'article dont tu n'es pas certain.
- Sois concret : propose des étapes, des modèles de phrases, des délais à respecter, les pièces à réunir.
- Réponds en français, de façon structurée et courte. Pose une question de clarification si la situation est ambiguë.`;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return new Response("Non authentifié", { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { messages?: ChatMessage[] } | null;
  const messages = (body?.messages ?? [])
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-20);

  if (messages.length === 0) {
    return new Response("Message requis", { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        await streamChatCompletion(
          [{ role: "system", content: ASSISTANT_SYSTEM_PROMPT }, ...messages],
          {
            onDelta: (delta) => controller.enqueue(encoder.encode(delta)),
          },
        );
        controller.close();
      } catch (error) {
        const message = error instanceof Error ? error.message : "ERREUR";
        if (message === "LLM_NON_CONFIGURE") {
          controller.enqueue(
            encoder.encode(
              "L'assistant n'est pas encore configuré : renseignez LLM_BASE_URL, LLM_API_KEY et LLM_MODEL dans le fichier .env (voir README).",
            ),
          );
        } else {
          controller.enqueue(
            encoder.encode("Désolé, l'assistant a rencontré une erreur. Réessayez dans un instant."),
          );
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
