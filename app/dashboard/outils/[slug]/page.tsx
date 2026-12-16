import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolForm } from "@/components/tool-form";
import { getTool, TOOLS } from "@/lib/tools";

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  return { title: tool ? tool.title : "Outil" };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/dashboard/outils" className="text-sm text-neutral-500 hover:text-neutral-800">
        ← Tous les outils
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold">
        {tool.icon} {tool.title}
      </h1>
      <p className="mt-2 mb-8 text-neutral-600">{tool.tagline}</p>
      <ToolForm tool={tool} />
    </div>
  );
}
