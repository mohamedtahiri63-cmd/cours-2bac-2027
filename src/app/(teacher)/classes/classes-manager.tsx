"use client";

import { useEffect, useState } from "react";
import { Users, Plus, Upload, CheckCircle2 } from "lucide-react";
import type { ClassRecord, StudentRecord } from "@/types/domain";

export function ClassesManager() {
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<string>("");

  const [newClassName, setNewClassName] = useState("");
  const [newClassTrack, setNewClassTrack] = useState<"2BAC_PC" | "2BAC_SVT">(
    "2BAC_PC"
  );
  const [showNewClass, setShowNewClass] = useState(false);

  const [csvText, setCsvText] = useState("");
  const [showCsvImport, setShowCsvImport] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const refresh = async () => {
    setErrorMsg(null);
    const res = await fetch("/api/classes");
    const data = (await res.json()) as {
      classes?: ClassRecord[];
      students?: StudentRecord[];
      error?: string;
    };
    if (!res.ok) {
      setErrorMsg(data.error || "Impossible de charger les classes.");
      return;
    }
    setClasses(data.classes ?? []);
    setStudents(data.students ?? []);
    setSelectedClassId((prev) => prev || data.classes?.[0]?.id || "");
  };

  useEffect(() => {
    void refresh();
  }, []);

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    const res = await fetch("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "class",
        name: newClassName.trim(),
        track: newClassTrack,
      }),
    });
    if (res.ok) {
      setNewClassName("");
      setShowNewClass(false);
      setNotice("Nouvelle classe créée avec succès.");
      await refresh();
    }
  };

  const handleImportCsv = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !csvText.trim()) return;
    const entries = csvText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [firstName = "", lastName = "", studentCode = ""] = line
          .split(/[;,]/)
          .map((p) => p.trim());
        return { firstName, lastName, studentCode };
      })
      .filter((item) => item.firstName.length > 0);

    if (entries.length === 0) return;

    const res = await fetch("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "students",
        classId: selectedClassId,
        students: entries,
      }),
    });
    if (res.ok) {
      setCsvText("");
      setShowCsvImport(false);
      setNotice(`${entries.length} élève(s) ajouté(s) avec identifiants générés.`);
      await refresh();
    }
  };

  const activeStudents = students.filter((s) => s.classId === selectedClassId);
  const activeClass = classes.find((c) => c.id === selectedClassId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Gestion des Classes (2BAC PC &amp; SVT)
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Créez vos classes, importez vos listes CSV et suivez la
            participation individuelle (aucun classement public).
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setShowCsvImport((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
          >
            <Upload className="h-4 w-4" />
            Importer élèves (CSV)
          </button>
          <button
            type="button"
            onClick={() => setShowNewClass((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
          >
            <Plus className="h-4 w-4 text-[#C9A227]" />
            Nouvelle classe
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl bg-[#15803D]/10 border border-[#15803D]/30 px-4 py-3 text-xs font-semibold text-[#15803D]">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl bg-[#991B1B]/10 border border-[#991B1B]/30 px-4 py-3 text-xs font-semibold text-[#991B1B]">
          {errorMsg}
        </div>
      )}

      {showNewClass && (
        <form
          onSubmit={handleCreateClass}
          className="rounded-2xl bg-white p-5 border-2 border-[#C9A227] flex flex-wrap items-end gap-4"
        >
          <div className="flex-1 min-w-52">
            <label className="block text-xs font-bold uppercase text-slate-600">
              Nom de la classe
            </label>
            <input
              type="text"
              required
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="Ex: 2BAC PC — Groupe 3"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600">
              Filière
            </label>
            <select
              value={newClassTrack}
              onChange={(e) =>
                setNewClassTrack(e.target.value as "2BAC_PC" | "2BAC_SVT")
              }
              className="mt-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            >
              <option value="2BAC_PC">2BAC PC</option>
              <option value="2BAC_SVT">2BAC SVT</option>
            </select>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B]"
          >
            Créer la classe
          </button>
        </form>
      )}

      {showCsvImport && (
        <form
          onSubmit={handleImportCsv}
          className="rounded-2xl bg-white p-5 border-2 border-[#C9A227] space-y-3"
        >
          <p className="text-xs font-bold uppercase text-[#8A6A0A]">
            Import rapide dans « {activeClass?.name} » (format : Prénom, Nom[, Code])
          </p>
          <textarea
            rows={4}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder={"Sara, Mansouri\nMehdi, Kettani, PC1-22"}
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E293B]"
          >
            Importer dans la classe sélectionnée
          </button>
        </form>
      )}

      {/* Cartes des classes */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls) => {
          const count = students.filter((s) => s.classId === cls.id).length;
          const isSelected = cls.id === selectedClassId;
          return (
            <button
              key={cls.id}
              type="button"
              onClick={() => setSelectedClassId(cls.id)}
              className={`text-left rounded-2xl p-5 border-2 transition ${
                isSelected
                  ? "border-[#0F172A] bg-white shadow-md"
                  : "border-slate-200 bg-white/80 hover:border-[#C9A227]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#0F172A] px-3 py-1 text-xs font-semibold text-[#E5C158]">
                  {cls.track === "2BAC_PC" ? "2BAC PC" : "2BAC SVT"}
                </span>
                <span className="text-xs font-semibold text-[#15803D]">
                  {cls.avgParticipation} % participation
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-[#0F172A]">
                {cls.name}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                {count} élève(s) enregistré(s) • {cls.sessionsCount} séances
              </p>
            </button>
          );
        })}
      </div>

      {/* Liste des élèves de la classe sélectionnée */}
      <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#C9A227]" />
            <h3 className="text-sm font-bold text-[#0F172A]">
              Élèves — {activeClass?.name ?? "..."} ({activeStudents.length})
            </h3>
          </div>
          <span className="text-xs text-[#64748B]">
            Suivi strictement privé professeur
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-[#64748B]">
              <tr>
                <th className="px-5 py-3">Identifiant classe</th>
                <th className="px-5 py-3">Prénom &amp; Nom</th>
                <th className="px-5 py-3">Participation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeStudents.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-mono text-xs font-bold text-[#0F172A]">
                    {s.studentCode}
                  </td>
                  <td className="px-5 py-3 font-medium">
                    {s.firstName} {s.lastName}
                  </td>
                  <td className="px-5 py-3 text-xs font-semibold text-[#15803D]">
                    {s.participationRate} %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

