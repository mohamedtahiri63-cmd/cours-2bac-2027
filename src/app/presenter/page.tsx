import { redirect } from "next/navigation";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";
import { ProjectorView } from "./projector-view";

/**
 * Mode Vidéoprojecteur plein écran (strictement anonyme).
 * Route protégée par `src/proxy.ts` + re-vérification serveur ici.
 */
export default async function PresenterPage() {
  const teacher = await getAuthenticatedTeacher();
  if (!teacher) {
    redirect("/login?next=/presenter");
  }

  return <ProjectorView />;
}

