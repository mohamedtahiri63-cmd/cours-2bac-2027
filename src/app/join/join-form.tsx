"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { QrCode, ArrowRight, AlertCircle } from "lucide-react";

export function JoinForm({ initialCode }: { initialCode: string }) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode || "2BAC27");
  const [studentCode, setStudentCode] = useState("PC1-04");
  const [studentName, setStudentName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = code.trim().toUpperCase();
    const cleanedStudent = studentCode.trim().toUpperCase();
    if (!cleaned || !cleanedStudent) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/live/${cleaned}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentCode: cleanedStudent,
          studentName: studentName.trim() || undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error || "Impossible de rejoindre la séance.");
        return;
      }
      const data = (await res.json()) as {
        participant: { studentCode: string; studentName: string };
      };
      const params = new URLSearchParams({
        student: data.participant.studentCode,
        name: data.participant.studentName,
      });
      router.push(`/session/${cleaned}?${params.toString()}`);
    } catch {
      setError("Erreur réseau. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0F172A] flex items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-3xl bg-[#F8F7F4] p-7 shadow-2xl border-2 border-[#C9A227]/40">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F172A] text-[#E5C158]">
            <QrCode className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-lg font-bold text-[#0F172A]">
              Rejoindre une séance
            </h1>
            <p className="text-xs text-[#64748B]">
              Espace Élève • Temps réel sans installation
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#991B1B]/10 p-3 text-xs text-[#991B1B]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="sessionCode"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Code de la séance
            </label>
            <input
              id="sessionCode"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="2BAC27"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-xl font-extrabold tracking-[0.2em] text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/50"
            />
          </div>

          <div>
            <label
              htmlFor="studentCode"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Identifiant de classe (ex. PC1-04)
            </label>
            <input
              id="studentCode"
              type="text"
              required
              value={studentCode}
              onChange={(e) => setStudentCode(e.target.value.toUpperCase())}
              placeholder="PC1-04"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/50"
            />
          </div>

          <div>
            <label
              htmlFor="studentName"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Prénom &amp; Nom (facultatif si déjà inscrit)
            </label>
            <input
              id="studentName"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Yassine Chraibi"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#1E293B] disabled:opacity-50 transition shadow-md"
          >
            {loading ? "Connexion..." : "Entrer dans la séance"}
            <ArrowRight className="h-4 w-4 text-[#E5C158]" />
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link href="/" className="text-xs text-[#64748B] hover:text-[#0F172A]">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
