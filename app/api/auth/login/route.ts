import { NextResponse } from "next/server";
import { findUserByEmail, setSessionCookie, verifyPassword } from "@/lib/data";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
  } | null;

  const email = body?.email?.trim() ?? "";
  const password = body?.password ?? "";
  const user = email ? await findUserByEmail(email) : undefined;

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Email ou mot de passe incorrect." }, { status: 401 });
  }

  await setSessionCookie(user.id);
  return NextResponse.json({ ok: true });
}
