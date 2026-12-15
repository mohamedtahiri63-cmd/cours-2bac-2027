import { SiteHeader } from "@/components/portfolio/site-header";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";
import { CatalogClient } from "./catalog-client";

interface NiveauxPageProps {
  searchParams: Promise<{ level?: string; semester?: string; category?: string }>;
}

export default async function NiveauxPage({ searchParams }: NiveauxPageProps) {
  const params = await searchParams;
  const teacher = await getAuthenticatedTeacher();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0F172A]">
      <SiteHeader isTeacherAuthenticated={Boolean(teacher)} />
      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-10">
        <CatalogClient
          initialLevel={params.level || "all"}
          initialSemester={params.semester || "all"}
          initialCategory={params.category || "all"}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
