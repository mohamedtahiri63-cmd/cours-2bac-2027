import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pr. Mohamed Tahiri — Mathématiques au Lycée (TCSF, 1BAC, 2BAC)",
  description:
    "Site web officiel du Pr. Mohamed Tahiri : Cours de mathématiques LaTeX, Devoirs Libres (2BACSEF, 2BACSM, 1BAC, TCSF), Devoirs Surveillés, Examens Nationaux et séances interactives.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
