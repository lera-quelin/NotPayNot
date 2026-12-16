import { NextResponse } from "next/server";
import { createUser, setSessionCookie } from "@/lib/data";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    name?: string;
    password?: string;
  } | null;

  const email = body?.email?.trim() ?? "";
  const name = body?.name?.trim() ?? "";
  const password = body?.password ?? "";

  if (!email.includes("@") || name.length < 1 || password.length < 8) {
    return NextResponse.json(
      { error: "Email valide, nom et mot de passe d'au moins 8 caractères requis." },
      { status: 400 },
    );
  }

  try {
    const user = await createUser(email, name, password);
    await setSessionCookie(user.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "email_taken") {
      return NextResponse.json({ error: "Un compte existe déjà avec cet email." }, { status: 409 });
    }
    return NextResponse.json({ error: "Erreur inattendue." }, { status: 500 });
  }
}
