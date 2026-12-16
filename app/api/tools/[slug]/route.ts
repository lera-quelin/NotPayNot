import { NextResponse } from "next/server";
import { getCurrentUser, saveLetter } from "@/lib/data";
import { streamChatCompletion, type ChatMessage } from "@/lib/llm";
import { getTool } from "@/lib/tools";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) {
    return NextResponse.json({ error: "Outil inconnu." }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, string> | null;
  const values = body ?? {};
  const filled = tool.fields
    .map((f) => `${f.label} : ${values[f.name]?.trim() || "(non renseigné)"}`)
    .join("\n");

  const messages: ChatMessage[] = [
    { role: "system", content: tool.systemPrompt },
    {
      role: "user",
      content: `Rédige le document demandé avec les informations suivantes :\n\n${filled}\n\nNe pose pas de question : complète les manques entre crochets [à compléter].`,
    },
  ];

  try {
    const content = await streamChatCompletion(messages, { onDelta: () => {} });
    const letter = await saveLetter(user.id, tool.slug, tool.title, content);
    return NextResponse.json({ letter });
  } catch (error) {
    const message = error instanceof Error ? error.message : "ERREUR";
    if (message === "LLM_NON_CONFIGURE") {
      return NextResponse.json(
        { error: "Assistant non configuré : renseignez LLM_BASE_URL, LLM_API_KEY et LLM_MODEL dans .env." },
        { status: 503 },
      );
    }
    return NextResponse.json({ error: "La génération a échoué. Réessayez." }, { status: 502 });
  }
}
