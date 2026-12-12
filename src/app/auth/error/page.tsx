import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-[#F8F7F4] p-8 shadow-2xl border border-[#C9A227]/30 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#991B1B]/10 text-[#991B1B]">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-bold text-[#0F172A]">
          Lien d&apos;authentification invalide ou expiré
        </h1>
        <p className="mt-3 text-sm text-[#475569] leading-relaxed">
          Impossible de valider votre session Supabase. Le lien de confirmation
          a peut-être déjà été utilisé ou expiré.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la connexion
        </Link>
      </div>
    </main>
  );
}

