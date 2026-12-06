import { createFileRoute } from "@tanstack/react-router";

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

export const Route = createFileRoute("/api/admin/stories")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const { getAdminRuntimeInfo, listAllClientStories, verifyAdminRequest } =
            await import("@/lib/client-stories.server");
          const auth = await verifyAdminRequest(request);
          if (!auth.ok) {
            return jsonResponse({ ok: false, error: auth.error }, auth.status);
          }

          const [stories, runtime] = await Promise.all([
            listAllClientStories(),
            getAdminRuntimeInfo(),
          ]);

          return jsonResponse({ ok: true, stories, runtime });
        } catch (err) {
          console.error("[api/admin/stories] GET failed:", err);
          return jsonResponse({ ok: false, error: "Could not load client stories." }, 500);
        }
      },
    },
  },
});
