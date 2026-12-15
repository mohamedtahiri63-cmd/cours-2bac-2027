import { SiteHeader } from "@/components/portfolio/site-header";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";
import { DevoirInteractive } from "./devoir-interactive";

export const metadata = {
  title: "Devoir Libre N° 2 — S1 (2BACSEF) | Pr. Mohamed Tahiri",
  description:
    "Devoir Libre N° 2 du Semestre 1 (2BACSEF — PC & SVT, 2026/2027) par Pr. Mohamed Tahiri : énoncé complet KaTeX, barème sur 20 points, indices, corrigé et téléchargement PDF.",
};

export default async function DevoirLibre2Page() {
  const teacher = await getAuthenticatedTeacher();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0F172A]">
      <SiteHeader isTeacherAuthenticated={Boolean(teacher)} />
      <main className="flex-1 mx-auto max-w-5xl w-full px-5 sm:px-6 py-8 sm:py-10">
        <DevoirInteractive />
      </main>
      <SiteFooter />
    </div>
  );
}
