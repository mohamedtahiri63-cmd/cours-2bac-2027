import { type NextRequest } from "next/server";
import {
  getOrCreateSession,
  serializeSessionForRole,
  subscribeSession,
} from "@/lib/live/store";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Flux Server-Sent Events (SSE) temps réel pour synchroniser instantanément
 * le Pupitre Professeur, l'Écran Projecteur anonyme et les Smartphones Élèves.
 */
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
      return new Response(
        JSON.stringify({ error: "Authentification professeur requise." }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }
    role = requestedRole;
  }

  const encoder = new TextEncoder();
  const initialSession = getOrCreateSession(code);

  let cleanup: (() => void) | null = null;

  const stream = new ReadableStream({
    start(controller) {
      const sendState = (sessionState = initialSession) => {
        const payload = serializeSessionForRole(sessionState, role, studentCode);
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
        );
      };

      // Envoi immédiat de l'état initial
      sendState(initialSession);

      // Abonnement aux mises à jour en temps réel
      const unsubscribe = subscribeSession(initialSession.code, (updated) => {
        sendState(updated);
      });

      // Heartbeat toutes les 15s pour maintenir la connexion mobile ouverte
      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping ${Date.now()}\n\n`));
        } catch {
          clearInterval(heartbeat);
        }
      }, 15000);

      cleanup = () => {
        clearInterval(heartbeat);
        unsubscribe();
      };

      request.signal.addEventListener("abort", () => {
        cleanup?.();
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      });
    },
    cancel() {
      cleanup?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

