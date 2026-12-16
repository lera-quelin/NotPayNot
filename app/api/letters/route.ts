import { NextResponse } from "next/server";
import { getCurrentUser, listLetters } from "@/lib/data";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }
  return NextResponse.json({ letters: await listLetters(user.id) });
}
