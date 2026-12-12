"use client";

import { useRef, useState } from "react";
import { Delete, RotateCcw } from "lucide-react";
import { MathRenderer } from "./math-renderer";

interface MathFormulaInputProps {
  value: string;
  onChange: (latex: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

interface KeyDef {
  label: string;
  insert: string;
  cursorOffset?: number;
}

const KEYS_ESSENTIALS: KeyDef[] = [
  { label: "a/b", insert: "\\frac{}{}", cursorOffset: -3 },
  { label: "√□", insert: "\\sqrt{}", cursorOffset: -1 },
  { label: "x²", insert: "x^2" },
  { label: "xⁿ", insert: "^{}", cursorOffset: -1 },
  { label: "( )", insert: "()", cursorOffset: -1 },
  { label: "x", insert: "x" },
  { label: "+", insert: " + " },
  { label: "−", insert: " - " },
  { label: "·", insert: "\\cdot " },
  { label: "+ k", insert: " + k" },
  { label: "1/4", insert: "\\frac{1}{4}" },
  { label: "1/2", insert: "\\frac{1}{2}" },
];

const KEYS_ANALYSE_2BAC: KeyDef[] = [
  { label: "∫", insert: "\\int " },
  { label: "ln()", insert: "\\ln()", cursorOffset: -1 },
  { label: "eˣ", insert: "e^{}", cursorOffset: -1 },
  { label: "cos", insert: "\\cos()", cursorOffset: -1 },
  { label: "sin", insert: "\\sin()", cursorOffset: -1 },
  { label: "lim", insert: "\\lim_{x \\to +\\infty} " },
  { label: "u'", insert: "u'(x)" },
  { label: "π", insert: "\\pi" },
  { label: "+∞", insert: "+\\infty" },
  { label: "−∞", insert: "-\\infty" },
  { label: "ℝ", insert: "\\R" },
  { label: "=", insert: " = " },
];

/**
 * Éditeur mathématique tactile optimisé pour smartphones 2BAC PC/SVT :
 * - Clavier virtuel en 2 onglets (Essentiels / Analyse 2BAC)
 * - Grandes touches tactiles >= 44px
 * - Aperçu KaTeX instantané à la frappe
 */
export function MathFormulaInput({
  value,
  onChange,
  disabled = false,
  placeholder = "Ex: \\frac{1}{4}(x^2 + x + 1)^4 + k",
}: MathFormulaInputProps) {
  const [tab, setTab] = useState<"essentials" | "analyse">("essentials");
  const inputRef = useRef<HTMLInputElement>(null);

  const insertToken = (key: KeyDef) => {
    if (disabled) return;
    const el = inputRef.current;
    if (!el) {
      onChange(value + key.insert);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + key.insert + value.slice(end);
    onChange(next);

    const targetPos = start + key.insert.length + (key.cursorOffset ?? 0);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(targetPos, targetPos);
    });
  };

  const handleBackspace = () => {
    if (disabled || !value) return;
    const el = inputRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    if (start !== end) {
      onChange(value.slice(0, start) + value.slice(end));
    } else if (start > 0) {
      onChange(value.slice(0, start - 1) + value.slice(start));
    }
  };

  const keys = tab === "essentials" ? KEYS_ESSENTIALS : KEYS_ANALYSE_2BAC;

  return (
    <div className="space-y-3">
      {/* Aperçu mathématique KaTeX en direct */}
      <div className="min-h-18 rounded-2xl bg-[#0F172A] px-4 py-3.5 text-white flex items-center justify-center border-2 border-[#C9A227]/40 overflow-x-auto">
        {value.trim() ? (
          <MathRenderer display latex={value} className="text-lg" />
        ) : (
          <span className="text-xs text-slate-400">
            Aperçu de votre formule mathématique ici...
          </span>
        )}
      </div>

      {/* Champ LaTeX éditable */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/40 disabled:bg-slate-100"
        />
        <button
          type="button"
          disabled={disabled}
          onClick={handleBackspace}
          title="Effacer un caractère"
          className="rounded-xl border border-slate-300 bg-white px-3 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          <Delete className="h-4 w-4" />
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange("")}
          title="Tout effacer"
          className="rounded-xl border border-slate-300 bg-white px-3 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Onglets clavier 2BAC */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab("essentials")}
            className={`rounded-lg py-1.5 transition ${
              tab === "essentials"
                ? "bg-[#0F172A] text-white"
                : "text-slate-600"
            }`}
          >
            Essentiels (a/b, √, xⁿ)
          </button>
          <button
            type="button"
            onClick={() => setTab("analyse")}
            className={`rounded-lg py-1.5 transition ${
              tab === "analyse" ? "bg-[#0F172A] text-white" : "text-slate-600"
            }`}
          >
            Analyse 2BAC (∫, ln, eˣ)
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {keys.map((k) => (
            <button
              key={k.label}
              type="button"
              disabled={disabled}
              onClick={() => insertToken(k)}
              className="min-h-11 rounded-xl border border-slate-200 bg-[#F8F7F4] text-sm font-bold text-[#0F172A] hover:border-[#C9A227] hover:bg-[#C9A227]/15 active:scale-95 transition disabled:opacity-40"
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

