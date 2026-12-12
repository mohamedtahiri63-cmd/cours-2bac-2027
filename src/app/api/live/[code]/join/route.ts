import { NextResponse, type NextRequest } from "next/server";
import { joinSessionParticipant } from "@/lib/live/store";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const body = (await request.json()) as {
    studentCode?: string;
    studentName?: string;
  };

  const studentCode = body.studentCode?.trim();
  if (!studentCode) {
    return NextResponse.json(
      { error: "Veuillez saisir votre identifiant de classe." },
      { status: 400 }
    );
  }

  const participant = joinSessionParticipant(
    code,
    studentCode,
    body.studentName
  );
  return NextResponse.json({ ok: true, participant });
}

