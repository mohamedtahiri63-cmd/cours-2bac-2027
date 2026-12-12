import { getSupabaseConfig, sanitizeRedirectPath } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

interface LoginPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const { isConfigured, isDemoMode } = getSupabaseConfig();
  const nextPath = sanitizeRedirectPath(params.next);

  return (
    <LoginForm
      isConfigured={isConfigured}
      isDemoMode={isDemoMode}
      nextPath={nextPath}
      initialError={params.error}
    />
  );
}

