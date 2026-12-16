import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/data";
import { LogoutButton } from "@/components/logout-button";

export const instant = false;

export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/connexion");
  }

  const links = [
    { href: "/dashboard", label: "Accueil", icon: "🏠" },
    { href: "/dashboard/assistant", label: "Assistant", icon: "💬" },
    { href: "/dashboard/outils", label: "Outils", icon: "🧰" },
    { href: "/dashboard/documents", label: "Mes documents", icon: "📁" },
  ];

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-neutral-200 bg-white p-4 md:flex">
        <Link href="/" className="mb-8 flex items-center gap-2 px-2 text-lg font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-sm text-white">
            VD
          </span>
          VosDroits
        </Link>
        <nav className="flex-1 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-neutral-100 pt-3">
          <p className="px-3 text-xs text-neutral-400">{user.email}</p>
          <LogoutButton />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-3 md:hidden">
          <Link href="/dashboard" className="font-bold">
            VosDroits
          </Link>
          <nav className="flex gap-3 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-neutral-600">
                {link.icon}
              </Link>
            ))}
          </nav>
        </header>
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
