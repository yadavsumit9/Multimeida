import { createFileRoute } from "@tanstack/react-router";
import { parseStorySlot, type MediaKind } from "@/lib/client-stories";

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

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { storeStoryMediaUpload, verifyAdminRequest } =
            await import("@/lib/client-stories.server");
          const auth = await verifyAdminRequest(request);
          if (!auth.ok) {
            return jsonResponse({ ok: false, error: auth.error }, auth.status);
          }

          const formData = await request.formData().catch(() => null);
          if (!formData) {
            return jsonResponse(
              { ok: false, error: "Expected multipart/form-data file upload." },
              400,
            );
          }

          const slot = parseStorySlot(formData.get("slot"));
          if (!slot) {
            return jsonResponse(
              { ok: false, error: "Invalid story slot. Only slots 1, 2, and 3 are allowed." },
              400,
            );
          }

          const rawKind = formData.get("kind");
          const kind: MediaKind | null =
            rawKind === "video" || rawKind === "thumbnail" ? rawKind : null;
          if (!kind) {
            return jsonResponse(
              { ok: false, error: "Upload kind must be 'video' or 'thumbnail'." },
              400,
            );
          }

          const uploaded = formData.get("file");
          if (!(uploaded instanceof File)) {
            return jsonResponse({ ok: false, error: "No file was included in the upload." }, 400);
          }

          const stored = await storeStoryMediaUpload({ slot, kind, file: uploaded });
          if (!stored.ok) {
            return jsonResponse({ ok: false, error: stored.error }, stored.status);
          }

          return jsonResponse({
            ok: true,
            storagePath: stored.storagePath,
            publicUrl: stored.publicUrl,
            contentType: stored.contentType,
            sizeBytes: stored.sizeBytes,
          });
        } catch (err) {
          console.error("[api/admin/upload] POST failed:", err);
          return jsonResponse({ ok: false, error: "File upload failed on the server." }, 500);
        }
      },
    },
  },
});
