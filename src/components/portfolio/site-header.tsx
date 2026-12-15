import Link from "next/link";
import { GraduationCap, QrCode } from "lucide-react";
import { TEACHER_PROFILE } from "@/data/portfolio-catalog";

interface SiteHeaderProps {
  isTeacherAuthenticated?: boolean;
}

export function SiteHeader({ isTeacherAuthenticated = false }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0F172A]/95 backdrop-blur text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-lg shadow-sm">
            MT
          </span>
          <div>
            <p className="font-bold tracking-wide text-sm sm:text-base text-white leading-tight">
              {TEACHER_PROFILE.brandName}
            </p>
            <p className="text-[11px] text-[#E5C158]">
              Mathématiques • Lycée {TEACHER_PROFILE.academicYear}
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
          <Link href="/" className="hover:text-[#E5C158] transition">
            Accueil
          </Link>
          <Link href="/niveaux" className="hover:text-[#E5C158] transition">
            Niveaux &amp; Devoirs
          </Link>
          <Link
            href="/devoirs/2bacsef-devoir-libre-2-s1"
            className="text-[#E5C158] font-semibold hover:text-white transition"
          >
            Devoir Libre N°2 (2BACSEF)
          </Link>
          <Link
            href="/join"
            className="inline-flex items-center gap-1.5 hover:text-[#E5C158] transition"
          >
            <QrCode className="h-3.5 w-3.5 text-[#C9A227]" />
            Séance Live
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/niveaux"
            className="md:hidden rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            Devoirs
          </Link>
          <Link
            href={isTeacherAuthenticated ? "/dashboard" : "/login"}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A227] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#0F172A] hover:bg-[#E5C158] transition"
          >
            <GraduationCap className="h-4 w-4" />
            <span>{isTeacherAuthenticated ? "Mon Espace" : "Espace Prof"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
