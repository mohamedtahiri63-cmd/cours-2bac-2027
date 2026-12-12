import { NextResponse, type NextRequest } from "next/server";
import {
  addClassRecord,
  addStudentsBatch,
  listClassesAndStudents,
} from "@/lib/live/store";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient, getAuthenticatedTeacher } from "@/lib/supabase/server";

export async function GET() {
  const teacher = await getAuthenticatedTeacher();
  if (!teacher) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return NextResponse.json({ ...listClassesAndStudents(), source: "demo" });
  }

  const supabase = await createClient();

  const { data: classRows, error: classErr } = await supabase
    .from("classes")
    .select("id, name, track, academic_year")
    .order("created_at", { ascending: true });

  if (classErr) {
    return NextResponse.json(
      {
        error: `Erreur Supabase (tables non encore créées ?) : ${classErr.message}`,
        classes: [],
        students: [],
        source: "supabase",
      },
      { status: 500 }
    );
  }

  const { data: studentRows, error: studentErr } = await supabase
    .from("students")
    .select("id, class_id, student_code, first_name, last_name")
    .order("student_code", { ascending: true });

  if (studentErr) {
    return NextResponse.json(
      { error: studentErr.message, classes: [], students: [], source: "supabase" },
      { status: 500 }
    );
  }

  const classes = (classRows ?? []).map((c) => ({
    id: String(c.id),
    name: c.name,
    track: c.track as "2BAC_PC" | "2BAC_SVT",
    academicYear: c.academic_year,
    sessionsCount: 0,
    avgParticipation: 100,
  }));

  const students = (studentRows ?? []).map((s) => ({
    id: String(s.id),
    classId: String(s.class_id),
    studentCode: s.student_code,
    firstName: s.first_name,
    lastName: s.last_name,
    participationRate: 100,
  }));

  return NextResponse.json({ classes, students, source: "supabase" });
}

export async function POST(request: NextRequest) {
  const teacher = await getAuthenticatedTeacher();
  if (!teacher) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const body = (await request.json()) as {
    type?: "class" | "students";
    name?: string;
    track?: "2BAC_PC" | "2BAC_SVT";
    classId?: string;
    students?: { firstName: string; lastName: string; studentCode?: string }[];
  };

  const { isConfigured } = getSupabaseConfig();

  // Mode démo local
  if (!isConfigured) {
    if (body.type === "class") {
      if (!body.name?.trim() || !body.track) {
        return NextResponse.json(
          { error: "Nom de classe et filière requis." },
          { status: 400 }
        );
      }
      return NextResponse.json({
        ok: true,
        class: addClassRecord(body.name, body.track),
      });
    }
    if (body.type === "students") {
      if (!body.classId || !body.students?.length) {
        return NextResponse.json(
          { error: "Classe et liste d'élèves requises." },
          { status: 400 }
        );
      }
      return NextResponse.json({
        ok: true,
        students: addStudentsBatch(body.classId, body.students),
      });
    }
    return NextResponse.json({ error: "Opération invalide." }, { status: 400 });
  }

  // Mode Supabase PostgreSQL réel (protégé par RLS)
  const supabase = await createClient();

  // Garantit que la ligne `public.teachers` existe pour le professeur authentifié
  await supabase.from("teachers").upsert(
    {
      id: teacher.id,
      email: teacher.email,
      full_name: teacher.fullName,
      school_name: teacher.schoolName,
    },
    { onConflict: "id" }
  );

  if (body.type === "class") {
    if (!body.name?.trim() || !body.track) {
      return NextResponse.json(
        { error: "Nom de classe et filière requis." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("classes")
      .insert({
        teacher_id: teacher.id,
        name: body.name.trim(),
        track: body.track,
        academic_year: "2026-2027",
      })
      .select("id, name, track, academic_year")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      class: {
        id: String(data.id),
        name: data.name,
        track: data.track,
        academicYear: data.academic_year,
        sessionsCount: 0,
        avgParticipation: 100,
      },
    });
  }

  if (body.type === "students") {
    if (!body.classId || !body.students?.length) {
      return NextResponse.json(
        { error: "Classe et liste d'élèves requises." },
        { status: 400 }
      );
    }

    const numericClassId = Number(body.classId);
    const { data: cls } = await supabase
      .from("classes")
      .select("track")
      .eq("id", numericClassId)
      .maybeSingle();

    const { count: existingCount } = await supabase
      .from("students")
      .select("id", { count: "exact", head: true })
      .eq("class_id", numericClassId);

    const prefix = cls?.track === "2BAC_SVT" ? "SVT" : "PC";
    const baseIndex = existingCount ?? 0;

    const rows = body.students.map((s, idx) => ({
      class_id: numericClassId,
      student_code:
        s.studentCode?.trim().toUpperCase() ||
        `${prefix}-${String(baseIndex + idx + 1).padStart(2, "0")}`,
      first_name: s.firstName.trim(),
      last_name: (s.lastName || "").trim(),
    }));

    const { data, error } = await supabase
      .from("students")
      .insert(rows)
      .select("id, class_id, student_code, first_name, last_name");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, students: data });
  }

  return NextResponse.json(
    { error: "Type d'opération invalide." },
    { status: 400 }
  );
}
