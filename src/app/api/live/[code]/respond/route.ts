import { NextResponse, type NextRequest } from "next/server";
import {
  submitStudentResponse,
  type SubmitResponseInput,
} from "@/lib/live/store";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const body = (await request.json()) as Partial<SubmitResponseInput>;

  if (!body.clientRequestId || !body.questionId || !body.studentCode) {
    return NextResponse.json(
      { error: "Paramètres de réponse incomplets." },
      { status: 400 }
    );
  }

  // Protection contre les photos non compressées (> 1,5 Mo en DataURL)
  if (body.photoDataUrl && body.photoDataUrl.length > 1_500_000) {
    return NextResponse.json(
      { error: "Image trop volumineuse. Réessayez avec une photo plus légère." },
      { status: 413 }
    );
  }

  const result = submitStudentResponse(code, {
    clientRequestId: body.clientRequestId,
    questionId: body.questionId,
    studentCode: body.studentCode,
    studentName: body.studentName,
    selectedOptionId: body.selectedOptionId,
    textValue: body.textValue,
    latexValue: body.latexValue,
    photoDataUrl: body.photoDataUrl,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json({
    ok: true,
    confirmedAt: result.confirmedAt,
    responseId: result.response.id,
  });
}

