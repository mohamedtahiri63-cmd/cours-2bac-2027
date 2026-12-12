import { NextResponse, type NextRequest } from "next/server";
import {
  getOrCreateSession,
  serializeSessionForRole,
} from "@/lib/live/store";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const { searchParams } = new URL(request.url);
  const requestedRole = searchParams.get("role") || "student";
  const studentCode = searchParams.get("student") || undefined;

  let role: "teacher" | "projector" | "student" = "student";
  if (requestedRole === "teacher" || requestedRole === "projector") {
    const teacher = await getAuthenticatedTeacher();
    if (!teacher) {
      return NextResponse.json(
        { error: "Authentification professeur requise." },
        { status: 401 }
      );
    }
    role = requestedRole;
  }

  const session = getOrCreateSession(code);
  return NextResponse.json(serializeSessionForRole(session, role, studentCode));
}

