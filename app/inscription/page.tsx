import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Inscription" };

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-indigo-50 to-white px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold">Créez votre compte</h1>
          <p className="mt-1 mb-6 text-sm text-neutral-500">
            Gratuit, sans carte bancaire.{" "}
            <Link href="/tarifs" className="text-indigo-600 hover:underline">
              Voir les tarifs
            </Link>
          </p>
          <AuthForm mode="signup" />
        </div>
      </main>
    </div>
  );
}
