import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/media/$filename")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const { serveLocalMediaResponse } = await import("@/lib/client-stories.server");
        return serveLocalMediaResponse(params.filename, request);
      },
    },
  },
});
