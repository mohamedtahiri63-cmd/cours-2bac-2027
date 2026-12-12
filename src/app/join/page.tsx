import { JoinForm } from "./join-form";

interface JoinPageProps {
  searchParams: Promise<{ code?: string }>;
}

export default async function JoinPage({ searchParams }: JoinPageProps) {
  const params = await searchParams;
  return <JoinForm initialCode={params.code ?? ""} />;
}

