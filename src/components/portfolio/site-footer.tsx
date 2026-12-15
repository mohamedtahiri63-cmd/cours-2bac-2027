import Link from "next/link";
import { TEACHER_PROFILE, EDUCATION_LEVELS } from "@/data/portfolio-catalog";

export function SiteFooter() {
  return (
    <footer className="bg-[#090E1A] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-sm">
              MT
            </span>
            <div>
              <p className="font-bold text-white">{TEACHER_PROFILE.brandName}</p>
              <p className="text-xs text-[#E5C158]">{TEACHER_PROFILE.title}</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md">
            {TEACHER_PROFILE.bio}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
            Niveaux scolaires
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            {EDUCATION_LEVELS.map((lvl) => (
              <li key={lvl.slug}>
                <Link
                  href={`/niveaux?level=${lvl.slug}`}
                  className="hover:text-white transition"
                >
                  {lvl.code} — {lvl.badge}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
            Accès rapides
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link
                href="/devoirs/2bacsef-devoir-libre-2-s1"
                className="hover:text-white transition"
              >
                Devoir Libre N° 2 S1 (2BACSEF)
              </Link>
            </li>
            <li>
              <Link href="/niveaux" className="hover:text-white transition">
                Tous les Devoirs &amp; Cours
              </Link>
            </li>
            <li>
              <Link href="/join" className="hover:text-white transition">
                Rejoindre une séance interactive
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white transition">
                Connexion Espace Professeur
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {TEACHER_PROFILE.academicYear} — {TEACHER_PROFILE.brandName} • Portail
        de Mathématiques au Lycée Marocain
      </div>
    </footer>
  );
}
