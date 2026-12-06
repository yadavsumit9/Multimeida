import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "contact", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Contact Multimedia Marketing — Talk to Us" },
      {
        name: "description",
        content:
          "Get in touch with Multimedia Marketing. Call, WhatsApp, email or send us a message — we'll get back to you with a plan to grow your brand.",
      },
      { property: "og:title", content: "Contact Multimedia Marketing" },
      {
        property: "og:description",
        content:
          "Call, WhatsApp, email or send us a message — we'll get back to you with a plan to grow your brand.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/#contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/#contact" }],
  }),
  component: ContactRedirectFallback,
});

function ContactRedirectFallback() {
  const t = useT();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 text-center">
      <div>
        <p className="text-base text-muted-foreground">
          {t("Redirecting to our contact section...", "संपर्क विभागाकडे नेत आहोत...")}
        </p>
        <Link
          to="/"
          hash="contact"
          className="mt-4 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          {t("Go to Contact Us", "संपर्क विभागावर जा")}
        </Link>
      </div>
    </div>
  );
}
