import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/data";

export async function POST() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
