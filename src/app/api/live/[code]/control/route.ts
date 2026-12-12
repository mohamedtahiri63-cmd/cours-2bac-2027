import { NextResponse, type NextRequest } from "next/server";
import { applyTeacherControl, type ControlPayload } from "@/lib/live/store";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const teacher = await getAuthenticatedTeacher();
  if (!teacher) {
    return NextResponse.json(
      { error: "Action réservée au professeur authentifié." },
      { status: 401 }
    );
  }

  const { code } = await context.params;
  const body = (await request.json()) as ControlPayload;

  if (!body?.action) {
    return NextResponse.json({ error: "Action manquante." }, { status: 400 });
  }

  const updated = applyTeacherControl(code, body);
  return NextResponse.json({
    ok: true,
    updatedAt: updated.updatedAt,
    currentSlideIndex: updated.currentSlideIndex,
    revealCount: updated.revealCount,
    questionState: updated.questionState,
    spotlightResponseId: updated.spotlightResponseId,
  });
}

