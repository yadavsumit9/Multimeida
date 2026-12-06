import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Marketing Learning Hub | Multimedia Marketing" },
      { name: "description", content: "Explore practical marketing and website guides from Multimedia Marketing in Jalgaon." },
      { property: "og:title", content: "Marketing Learning Hub | Multimedia Marketing" },
      { property: "og:description", content: "Website, social media and advertising guides for growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Outlet />,
});
