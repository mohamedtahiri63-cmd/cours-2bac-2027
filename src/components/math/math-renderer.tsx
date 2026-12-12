"use client";

import katex from "katex";
import { useMemo } from "react";

interface MathRendererProps {
  latex: string;
  display?: boolean;
  className?: string;
}

const MACROS_2BAC: Record<string, string> = {
  "\\R": "\\mathbb{R}",
  "\\N": "\\mathbb{N}",
  "\\Z": "\\mathbb{Z}",
  "\\Q": "\\mathbb{Q}",
  "\\dx": "\\,\\mathrm{d}x",
};

/**
 * Rendu mathématique synchrone via KaTeX avec macros du programme 2BAC marocain.
 */
export function MathRenderer({
  latex,
  display = false,
  className = "",
}: MathRendererProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        macros: MACROS_2BAC,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

