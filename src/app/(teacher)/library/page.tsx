import Link from "next/link";
import { BookOpen, Radio, FileText } from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { PILOT_CHAPTER, PILOT_SLIDES } from "@/data/pilot-primitives";

export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Bibliothèque des Cours
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Contenus structurés par filière (2BAC PC / SVT), chapitre et
            séquences interactives.
          </p>
        </div>
        <Link
          href="/sessions/live"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E293B]"
        >
          <Radio className="h-4 w-4 text-[#C9A227]" />
          Présenter le chapitre pilote
        </Link>
      </div>

      <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#E5C158]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-[#C9A227]">
                Chapitre Pilote • {PILOT_CHAPTER.track}
              </span>
              <h2 className="text-xl font-bold text-[#0F172A]">
                {PILOT_CHAPTER.title}
              </h2>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-[#475569]">
            <FileText className="h-3.5 w-3.5" />
            Support PDF source : {PILOT_CHAPTER.totalPdfPages} pages
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {PILOT_SLIDES.map((slide) => (
            <div
              key={slide.id}
              className="rounded-xl border border-slate-200 p-4 hover:border-[#C9A227] transition bg-[#F8F7F4]/60"
            >
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span className="font-semibold text-[#0F172A]">
                  Diapo {slide.order} • {slide.phase}
                </span>
                <span className="uppercase tracking-wide text-[10px] font-bold text-[#8A6A0A] bg-[#C9A227]/15 px-2 py-0.5 rounded-full">
                  {slide.type}
                </span>
              </div>
              <h3 className="mt-2 font-bold text-[#0F172A]">{slide.title}</h3>
              {slide.formulaLatex && (
                <div className="mt-3 rounded-lg bg-white p-3 border border-slate-200 text-center text-sm overflow-x-auto">
                  <MathRenderer latex={slide.formulaLatex} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

