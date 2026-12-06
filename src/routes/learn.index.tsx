import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Footer } from "@/components/vevanta/Footer";
import { Button } from "@/components/ui/button";
import { POSTS, POSTS_MR } from "@/lib/learn";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: "Learn — Marketing Insights | Multimedia Marketing" },
      {
        name: "description",
        content:
          "Practical guides on websites, social media marketing and advertising from the Multimedia Marketing team — written for growing businesses.",
      },
      {
        property: "og:title",
        content: "Learn — Marketing Insights | Multimedia Marketing",
      },
      {
        property: "og:description",
        content:
          "Practical guides on websites, social media and advertising — written for growing businesses.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/learn" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/learn" }],
  }),
  component: LearnPage,
});

function PostCard({
  post,
  featured = false,
}: {
  post: (typeof POSTS)[number];
  featured?: boolean;
}) {
  const t = useT();

  return (
    <Link
      to="/learn/$slug"
      params={{ slug: post.slug }}
      className={`group block overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
        featured ? "md:col-span-2 lg:col-span-3" : ""
      }`}
    >
      <div className={featured ? "grid md:grid-cols-2" : ""}>
        <div className="overflow-hidden">
          <img
            src={post.image}
            alt={post.alt}
            width={1024}
            height={1024}
            loading="lazy"
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              featured ? "aspect-[4/3] md:h-full md:aspect-auto" : "aspect-[4/3]"
            }`}
          />
        </div>
        <div className="p-6 md:p-8">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {post.category}
          </span>
          <h3
            className={`mt-3 font-medium leading-snug ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {post.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
            {t("Read article", "लेख वाचा")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function LearnPage() {
  const t = useT();

  const posts = t(POSTS, POSTS_MR);
  const featured = posts[0];
  if (!featured) return null;
  const rest = posts.slice(1);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-12 pt-12 md:px-8 md:pb-16 md:pt-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="eyebrow">{t("Learn", "शिका")}</span>
              <span className="h-px w-12 bg-primary" />
            </div>
            <h1 className="mt-5 text-[2.125rem] font-medium leading-[1.08] sm:mt-6 sm:text-[2.6rem] md:text-6xl md:leading-[1.05] lg:text-[5rem]">
              {t("Ideas that grow", "कल्पना ज्या वाढवतात")}
              <span className="text-primary"> {t("your business", "तुमचा व्यवसाय")}</span>
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {t(
                "Practical guides on websites, social media and advertising — the same thinking we use for our clients, written in plain language.",
                "वेबसाइट्स, सोशल मीडिया आणि जाहिरातींबाबत सोपे मार्गदर्शक लेख. ग्राहकांसाठी वापरलेले आमचे अनुभव सोप्या भाषेत.",
              )}
            </p>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <PostCard post={featured} featured />
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/60 py-16 md:py-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow text-primary">
                {t("Want help applying this?", "हे प्रत्यक्षात आणण्यासाठी मदत हवी आहे?")}
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium md:text-5xl">
                {t(
                  "We turn ideas like these into real growth.",
                  "अशा कल्पनांचे आम्ही प्रत्यक्ष प्रगतीत रूपांतर करतो.",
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
