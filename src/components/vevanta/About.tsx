import { useT } from "@/lib/i18n";
import { ArrowUpRight, Play, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import s1 from "@/assets/story1.jpg";
import s2 from "@/assets/story2.jpg";
import s3 from "@/assets/story3.jpg";
import s4 from "@/assets/story4.jpg";

const INSTA = "https://www.instagram.com/multimedia.marketing_1";

export function About() {
  const t = useT();
  const REELS = [
    { img: s1, name: t("Brand Launch", "ब्रँडचा शुभारंभ"), tag: t("Reel Campaign", "रील मोहीम") },
    {
      img: s2,
      name: t("Behind the Scenes", "पडद्यामागील क्षण"),
      tag: t("Content Shoot", "कंटेंट चित्रीकरण"),
    },
    {
      img: s3,
      name: t("Client Review", "ग्राहकांचा अभिप्राय"),
      tag: t("Testimonial", "प्रशंसापत्र"),
    },
    {
      img: s4,
      name: t("Product Promo", "उत्पादनाचा प्रचार"),
      tag: t("Social Ads", "सोशल मीडिया जाहिराती"),
    },
  ];

  return (
    <section className="bg-secondary/45 py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-10 md:mb-12">
          <p className="animate-rise eyebrow text-primary">{t("Our Latest Work", "आमचे ताजे काम")}</p>
          <h2
            className="animate-rise mt-3 text-balance text-[1.75rem] font-medium leading-[1.15] tracking-[-0.02em] sm:mt-3.5 sm:text-3xl md:text-4xl lg:text-[2.75rem]"
            style={{ animationDelay: "80ms" }}
          >
            {t("Creative reels and shoots from Jalgaon", "जळगावमधील सर्जनशील रील्स आणि चित्रीकरण")}
            <span className="text-accent">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 min-[340px]:grid-cols-2 sm:gap-4 md:grid-cols-4 md:gap-6">
          {REELS.map((r, i) => (
            <a
              key={r.name}
              href={INSTA}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: `${200 + i * 90}ms` }}
              className="animate-rise group relative aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-muted shadow-soft transition-all duration-500 hover:-translate-y-2.5 hover:shadow-lift sm:rounded-[26px] md:rounded-[2.5rem]"
            >
              <img
                src={r.img}
                alt={r.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Glass controls */}
              <div className="absolute inset-x-3 top-3 z-10 flex items-start justify-between sm:inset-x-4 sm:top-4 md:inset-x-5 md:top-5">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-background/30 bg-background/20 text-background shadow-soft backdrop-blur-md transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 md:h-11 md:w-11">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4 md:h-4.5 md:w-4.5" />
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-background/20 bg-background/10 text-background/90 backdrop-blur-md sm:h-10 sm:w-10 md:h-11 md:w-11">
                  <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-4.5 md:w-4.5" />
                </span>
              </div>

              {/* Meta */}
              <div className="absolute bottom-4 left-3.5 right-3.5 z-10 sm:bottom-6 sm:left-5 sm:right-5 md:bottom-8 md:left-6 md:right-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-background/75 md:tracking-[0.2em]">
                  {r.tag}
                </p>
                <h3 className="mt-1 text-[0.95rem] font-semibold leading-snug tracking-tight text-background sm:mt-1.5 sm:text-lg md:mt-2 md:text-2xl">
                  {r.name}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-8 flex flex-col items-center sm:mt-10 md:mt-12">
          <Button
            asChild
            size="lg"
            className="group h-12 rounded-full bg-foreground px-6 text-sm text-background shadow-soft hover:bg-primary hover:text-primary-foreground sm:h-13 sm:px-7 sm:text-base"
          >
            <a href={INSTA} target="_blank" rel="noopener noreferrer">
              {t("Follow our Jalgaon journey", "जळगावमधील आमच्या प्रवासात सहभागी व्हा")}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 fill-current transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Button>
          <p className="mt-3.5 max-w-[34ch] text-center text-sm text-muted-foreground sm:mt-4 sm:max-w-none">
            {t(
              "See our latest reels, shoots and campaign work from Jalgaon.",
              "जळगावमधील आमचे नवीन रील्स, चित्रीकरण आणि जाहिरात मोहिमा पाहा.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
