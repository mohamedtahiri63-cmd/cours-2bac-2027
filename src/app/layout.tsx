import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COURS 2BAC 2027 — Plateforme interactive de mathématiques",
  description:
    "Enseignement interactif des mathématiques au lycée marocain (2BAC PC & SVT) : présentations vidéoprojecteur et participation élèves en temps réel.",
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

