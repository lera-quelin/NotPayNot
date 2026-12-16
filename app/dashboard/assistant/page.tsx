import type { Metadata } from "next";
import { AssistantChat } from "@/components/assistant-chat";
import { llmConfigured } from "@/lib/llm";

export const metadata: Metadata = { title: "Assistant" };

export default function AssistantPage() {
  return (
    <div className="mx-auto h-full max-w-4xl">
      <h1 className="mb-4 text-2xl font-extrabold">Assistant VosDroits</h1>
      <AssistantChat configured={llmConfigured()} />
    </div>
  );
}
