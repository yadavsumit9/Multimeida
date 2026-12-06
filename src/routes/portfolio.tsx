import { useT } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Footer } from "@/components/vevanta/Footer";
import { Button } from "@/components/ui/button";
import { PORTFOLIO, PORTFOLIO_MR } from "@/lib/portfolio";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Our Portfolio — Multimedia Marketing" },
      {
        name: "description",
        content:
          "Websites and digital projects built by Multimedia Marketing — e-commerce stores, business websites and online platforms.",
      },
      { property: "og:title", content: "Our Portfolio — Multimedia Marketing" },
      {
        property: "og:description",
        content: "Explore the websites and digital projects we have built for growing brands.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/portfolio" }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const t = useT();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-12 pt-12 md:px-8 md:pb-16 md:pt-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="eyebrow">{t("Portfolio", "आमचे प्रकल्प")}</span>
              <span className="h-px w-12 bg-primary" />
            </div>
            <h1 className="mt-5 text-[2.125rem] font-medium leading-[1.08] sm:mt-6 sm:text-[2.6rem] md:text-6xl md:leading-[1.05] lg:text-[5rem]">
              {t("Work that speaks", "काम जे सांगते")}
              <span className="text-primary"> {t("for itself", "स्वतःची ओळख")}</span>
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {t(
                "Websites and digital projects we have designed and built for growing brands. Click any project to visit the live website.",
                "वाढणाऱ्या ब्रँड्ससाठी आम्ही डिझाइन केलेल्या वेबसाइट्स आणि डिजिटल प्रकल्प. प्रत्यक्ष वेबसाइट पाहण्यासाठी कोणत्याही प्रकल्पावर क्लिक करा.",
              )}
            </p>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {t(PORTFOLIO, PORTFOLIO_MR).map((project) => (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-xl font-medium">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.copy}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      {t("Visit website", "वेबसाइट पाहा")}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/60 py-16 md:py-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow text-primary">
                {t("Your project could be next", "पुढचा प्रकल्प तुमचा असू शकतो")}
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium md:text-5xl">
                {t(
                  "Let’s build a website your customers remember.",
                  "ग्राहकांच्या लक्षात राहील अशी वेबसाइट तयार करूया.",
                )}
              </h2>
            </div>
            <Button asChild size="lg" className="h-12 shrink-0 rounded-full px-7 shadow-primary">
              <a href={WHATSAPP_CONTACT_URL} target="_blank" rel="noopener noreferrer">
                {t("Contact Us", "संपर्क करा")} <ArrowRight />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
