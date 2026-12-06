import { createFileRoute } from "@tanstack/react-router";
import { parseStorySlot, validateStoryUpdatePayload } from "@/lib/client-stories";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export const Route = createFileRoute("/api/admin/stories/$slot")({
  server: {
    handlers: {
      PUT: async ({ params, request }) => {
        try {
          const { saveClientStorySlot, verifyAdminRequest } =
            await import("@/lib/client-stories.server");
          const auth = await verifyAdminRequest(request);
          if (!auth.ok) {
            return jsonResponse({ ok: false, error: auth.error }, auth.status);
          }

          const slot = parseStorySlot(params.slot);
          if (!slot) {
            return jsonResponse(
              { ok: false, error: "Invalid story slot. Only slots 1, 2, and 3 are allowed." },
              400,
            );
          }

          const rawBody = await request.json().catch(() => null);
          const validated = validateStoryUpdatePayload(rawBody);
          if (!validated.ok) {
            return jsonResponse({ ok: false, error: validated.error }, 400);
          }

          const story = await saveClientStorySlot(slot, validated.data);
          return jsonResponse({ ok: true, story });
        } catch (err) {
          console.error("[api/admin/stories/$slot] PUT failed:", err);
          return jsonResponse(
            { ok: false, error: "Could not save and publish story changes." },
            500,
          );
        }
      },
    },
  },
});
