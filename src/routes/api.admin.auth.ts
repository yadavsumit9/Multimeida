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

export const Route = createFileRoute("/api/admin/auth")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const { getAdminRuntimeInfo, verifyAdminRequest } =
            await import("@/lib/client-stories.server");
          const runtime = await getAdminRuntimeInfo();
          const authHeader = request.headers.get("authorization");
          let authenticated = false;
          if (authHeader) {
            const check = await verifyAdminRequest(request);
            authenticated = check.ok;
          }
          return jsonResponse({ ok: true, runtime, authenticated });
        } catch (err) {
          console.error("[api/admin/auth] GET failed:", err);
          return jsonResponse({ ok: false, error: "Could not check admin status." }, 500);
        }
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => null)) as {
            action?: unknown;
            email?: unknown;
            password?: unknown;
          } | null;

          if (!body || typeof body !== "object") {
            return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
          }

          const action = body.action === "setup" ? "setup" : "login";
          const password = typeof body.password === "string" ? body.password : "";
          const email = typeof body.email === "string" ? body.email : "";

          const { authenticateAdminLogin, claimInitialAdminPassword, getAdminRuntimeInfo } =
            await import("@/lib/client-stories.server");

          const result =
            action === "setup"
              ? await claimInitialAdminPassword(password)
              : await authenticateAdminLogin({ email, password });

          if (!result.ok) {
            return jsonResponse({ ok: false, error: result.error }, result.status);
          }

          const runtime = await getAdminRuntimeInfo();
          return jsonResponse({ ok: true, token: result.token, runtime });
        } catch (err) {
          console.error("[api/admin/auth] POST failed:", err);
          return jsonResponse({ ok: false, error: "Authentication request failed." }, 500);
        }
      },
    },
  },
});
