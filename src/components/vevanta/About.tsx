import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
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

  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-scroll on mobile only (md breakpoint), pauses while the user interacts
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches || paused) return;
    const id = setInterval(() => {
      const el = railRef.current;
      if (!el) return;
      const card = el.querySelector("a");
      if (!card) return;
      const step = card.offsetWidth + 20; // gap-5 spacing
      const max = el.scrollWidth - el.clientWidth;
      const next = el.scrollLeft >= max - 8 ? 0 : el.scrollLeft + step;
      el.scrollTo({ left: next, behavior: "smooth" });
    }, 3500);
    return () => clearInterval(id);
  }, [paused]);

  const pauseAutoScroll = () => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 6000);
  };

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    setActive(Math.min(REELS.length - 1, Math.round((el.scrollLeft / max) * (REELS.length - 1))));
  };

  return (
    <section className="bg-secondary/45 py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <p className="animate-rise eyebrow text-primary">{t("Our Latest Work", "आमचे ताजे काम")}</p>
          <h2
            className="animate-rise mt-3.5 text-balance text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl lg:text-[2.75rem]"
            style={{ animationDelay: "80ms" }}
          >
            {t("Creative reels and shoots from Jalgaon", "जळगावमधील सर्जनशील रील्स आणि चित्रीकरण")}
            <span className="text-accent">.</span>
          </h2>
        </div>

        <div
          ref={railRef}
          onScroll={handleScroll}
          onTouchStart={pauseAutoScroll}
          onMouseDown={pauseAutoScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-5 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0"
        >
          {REELS.map((r, i) => (
            <a
              key={r.name}
              href={INSTA}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: `${200 + i * 90}ms` }}
              className="animate-rise group relative aspect-[9/16] w-[78%] shrink-0 snap-center overflow-hidden rounded-[2rem] bg-muted shadow-soft transition-all duration-500 hover:-translate-y-2.5 hover:shadow-lift sm:w-[46%] md:w-auto md:rounded-[2.5rem]"
            >
              <img
                src={r.img}
                alt={r.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Glass controls */}
              <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-background/30 bg-background/20 text-background shadow-soft backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-0.5 h-4.5 w-4.5 fill-current" />
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-background/20 bg-background/10 text-background/90 backdrop-blur-md">
                  <VolumeX className="h-4.5 w-4.5" />
                </span>
              </div>

              {/* Meta */}
              <div className="absolute bottom-8 left-6 right-6 z-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-background/70">
                  {r.tag}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-background md:text-2xl">
                  {r.name}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile swipe progress */}
        <div className="mt-6 flex justify-center gap-1.5 md:hidden">
          {REELS.map((r, i) => (
            <span
              key={r.name}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === active ? "w-7 bg-primary" : "w-2 bg-muted-foreground/20"
              }`}
            />
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-12 flex flex-col items-center">
          <Button
            asChild
            size="lg"
            className="group h-13 rounded-full bg-foreground px-7 text-background shadow-soft hover:bg-primary hover:text-primary-foreground"
          >
            <a href={INSTA} target="_blank" rel="noopener noreferrer">
              {t("Follow our Jalgaon journey", "जळगावमधील आमच्या प्रवासात सहभागी व्हा")}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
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
