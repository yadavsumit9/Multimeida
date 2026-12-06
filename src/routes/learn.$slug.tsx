import { useT } from "@/lib/i18n";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock } from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Footer } from "@/components/vevanta/Footer";
import { Button } from "@/components/ui/button";
import { POSTS, POSTS_MR, getPost } from "@/lib/learn";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";

export const Route = createFileRoute("/learn/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article not found — Multimedia Marketing" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} | Multimedia Marketing` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        {
          property: "og:url",
          content: `https://multimediamarketing.in/learn/${post.slug}`,
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `https://multimediamarketing.in/learn/${post.slug}` }],
    };
  },
  notFoundComponent: PostNotFound,
  component: PostPage,
});

function PostNotFound() {
  const t = useT();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-[1240px] flex-col items-start justify-center px-5 md:px-8">
        <h1 className="text-4xl font-medium md:text-6xl">
          {t("Article not found", "लेख सापडला नाही")}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-5 max-w-lg text-muted-foreground">
          {t(
            "The article you are looking for may have been moved or renamed.",
            "तुम्ही शोधत असलेला लेख हलवला असू शकतो किंवा त्याचे नाव बदलले असू शकते.",
          )}
        </p>
        <Button asChild size="lg" className="mt-8 h-12 rounded-full px-7 shadow-primary">
          <Link to="/learn">
            <ArrowLeft /> {t("Back to Learn", "लेखांकडे परत जा")}
          </Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}

function PostPage() {
  const t = useT();

  const { post: englishPost } = Route.useLoaderData();
  const post = t(englishPost, POSTS_MR.find((p) => p.slug === englishPost.slug) ?? englishPost);
  const related = t(POSTS, POSTS_MR)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <article className="mx-auto max-w-[860px] px-5 pt-12 md:px-8 md:pt-20">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {t("Back to Learn", "लेखांकडे परत जा")}
          </Link>

          <div className="mt-8 flex items-center gap-4 text-muted-foreground">
            <span className="eyebrow text-primary">{post.category}</span>
            <span className="h-px w-12 bg-primary" />
          </div>
          <h1 className="mt-5 text-4xl font-medium leading-[1.1] md:text-6xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-[24px] md:rounded-[32px]">
            <img
              src={post.image}
              alt={post.alt}
              width={1024}
              height={1024}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/8]"
            />
          </div>

          <p className="mt-10 text-lg leading-relaxed text-foreground/90 md:text-xl">
            {post.intro}
          </p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-2xl font-medium leading-snug md:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-6 space-y-3">
                  {section.list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-14 rounded-[20px] border border-border bg-secondary/60 p-6 md:p-9">
            <span className="eyebrow text-primary">{t("Key takeaways", "महत्त्वाचे मुद्दे")}</span>
            <ul className="mt-5 space-y-4">
              {post.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="eyebrow text-primary">{t("Keep reading", "आणखी वाचा")}</span>
            <span className="h-px w-12 bg-primary" />
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/learn/$slug"
                params={{ slug: p.slug }}
                className="group block overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {p.category}
                  </span>
                  <h3 className="mt-3 text-xl font-medium leading-snug">{p.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    {t("Read article", "लेख वाचा")}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-secondary/60 py-16 md:py-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow text-primary">{t("Ready to grow?", "वाढीसाठी तयार आहात?")}</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium md:text-5xl">
                {t(
                  "Let’s put these ideas to work for your brand.",
                  "या कल्पनांचा तुमच्या ब्रँडसाठी उपयोग करूया.",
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
