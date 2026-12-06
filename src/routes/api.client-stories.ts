import { createFileRoute } from "@tanstack/react-router";

function jsonResponse(
  body: unknown,
  status = 200,
  cacheControl = "public, max-age=0, must-revalidate",
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export const Route = createFileRoute("/api/client-stories")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const { listPublishedClientStories } = await import("@/lib/client-stories.server");
          const stories = await listPublishedClientStories();
          return jsonResponse({ ok: true, stories });
        } catch (err) {
          console.error("[api/client-stories] GET failed:", err);
          return jsonResponse(
            { ok: false, error: "Could not load published client stories." },
            500,
            "no-store",
          );
        }
      },
    },
  },
});
