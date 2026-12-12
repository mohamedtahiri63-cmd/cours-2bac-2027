import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  SlidersHorizontal,
  Radio,
  MonitorPlay,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";
import { signOutTeacherAction } from "@/app/auth/actions";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/classes", label: "Mes Classes", icon: Users },
  { href: "/library", label: "Bibliothèque Cours", icon: BookOpen },
  { href: "/editor", label: "Éditeur de Cours", icon: SlidersHorizontal },
  { href: "/sessions/live", label: "Pupitre Séance Live", icon: Radio },
  { href: "/presenter", label: "Mode Projecteur", icon: MonitorPlay },
];

export default async function TeacherLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const teacher = await getAuthenticatedTeacher();

  if (!teacher) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex bg-[#F8F7F4] text-[#0F172A]">
      <aside className="w-68 shrink-0 bg-[#0F172A] text-white hidden md:flex flex-col justify-between border-r border-white/10">
        <div>
          <div className="p-6 border-b border-white/10">
            <Link href="/dashboard" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-lg">
                ∫
              </span>
              <div>
                <p className="font-bold tracking-wide text-sm">
                  COURS 2BAC 2027
                </p>
                <p className="text-[11px] text-[#E5C158]">Espace Professeur</p>
              </div>
            </Link>
          </div>

          <nav className="p-4 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition"
                >
                  <Icon className="h-4 w-4 text-[#C9A227]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {teacher.mode === "supabase"
                  ? "Session Supabase Vérifiée"
                  : "Session Démo Protégée"}
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-white truncate">
              {teacher.fullName}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {teacher.email}
            </p>
          </div>

          <form action={signOutTeacherAction}>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#991B1B]/80 hover:border-[#991B1B] hover:text-white transition"
            >
              <LogOut className="h-3.5 w-3.5" />
              Se déconnecter
            </button>
          </form>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 backdrop-blur px-6 py-3.5">
          <div>
            <p className="text-sm font-bold text-[#0F172A]">
              {teacher.schoolName}
            </p>
            <p className="text-xs text-[#64748B]">
              Année scolaire 2026-2027 • 2BAC PC &amp; SVT
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/sessions/live"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] transition"
            >
              <Radio className="h-3.5 w-3.5 text-[#C9A227]" />
              Lancer une séance
            </Link>
            <form action={signOutTeacherAction} className="md:hidden">
              <button
                type="submit"
                className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:bg-slate-100"
                title="Se déconnecter"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </form>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
