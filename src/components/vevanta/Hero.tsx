import { ArrowRight } from "lucide-react";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";
import { FOUNDER_HERO_ARTWORK } from "@/lib/hero";
import { useLang, useT } from "@/lib/i18n";

export function Hero() {
  const t = useT();
  const lang = useLang();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-[#FFFFFF] pb-11 pt-4 sm:pb-14 sm:pt-7 md:pb-16 md:pt-8 lg:pb-14 lg:pt-10 xl:pb-16 xl:pt-12"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:items-center lg:gap-10 xl:gap-14">
          {/* Founder artwork — centered first on mobile/tablet (<1024px), right column on desktop (>=1024px) */}
          <div className="flex justify-center lg:order-2">
            <div className="w-[min(100%,clamp(250px,76vw,330px))] md:w-[min(392px,45svh)] lg:w-[min(100%,450px,64svh)] xl:w-[min(100%,526px,66svh)]">
              <img
                src={FOUNDER_HERO_ARTWORK.src}
                alt={t(FOUNDER_HERO_ARTWORK.altEn, FOUNDER_HERO_ARTWORK.altMr)}
                width={FOUNDER_HERO_ARTWORK.width}
                height={FOUNDER_HERO_ARTWORK.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full select-none object-contain"
              />
            </div>
          </div>

          {/* Brand message — stacked below artwork on mobile/tablet (<1024px), cohesive left column on desktop (>=1024px) */}
          <div className="mt-4 flex min-w-0 flex-col sm:mt-6 md:mt-7 lg:order-1 lg:mt-0">
            <div className="min-w-0 motion-safe:animate-rise motion-reduce:animate-none">
              <div className="flex items-center gap-2.5 text-muted-foreground sm:gap-4">
                <span className="eyebrow text-[0.625rem] tracking-[0.14em] sm:whitespace-nowrap sm:text-xs sm:tracking-[0.22em]">
                  {t("Result-Driven Digital Marketing", "परिणामकारक डिजिटल मार्केटिंग")}
                </span>
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-primary sm:w-12" />
              </div>

              <h1
                id="hero-heading"
                className="mt-3.5 text-balance text-[2rem] font-medium leading-[1.06] tracking-[-0.03em] text-foreground sm:mt-4 sm:text-[2.25rem] md:text-[2.625rem] lg:mt-5 lg:text-[3.375rem] lg:font-semibold lg:leading-[1.08] lg:tracking-[-0.035em] xl:text-[4rem]"
              >
                {lang === "mr" ? (
                  <>
                    ब्रँड्स जे वाढतात
                    <br />
                    <span className="text-primary">रणनीतीसह</span>
                    <span className="text-accent">.</span>
                  </>
                ) : (
                  <>
                    Brands That <br className="hidden lg:inline" />
                    Grow
                    <br className="lg:hidden" /> With <br className="hidden lg:inline" />
                    <span className="text-primary">Strategy</span>
                    <span className="text-accent">.</span>
                  </>
                )}
              </h1>
            </div>

            <div
              className="mt-4 min-w-0 motion-safe:animate-rise motion-reduce:animate-none sm:mt-5 lg:mt-6"
              style={{ animationDelay: "100ms" }}
            >
              <p className="max-w-[520px] text-[0.9375rem] font-normal leading-[1.6] text-muted-foreground sm:text-base md:text-[1.0625rem] lg:max-w-[510px] lg:text-[1.0625rem] lg:leading-[1.68] xl:text-[1.125rem]">
                {t(
                  "We help businesses build their online presence, reach the right audience, and turn digital attention into measurable growth.",
                  "आम्ही व्यवसायांना ऑनलाइन ओळख निर्माण करण्यास, योग्य ग्राहकांपर्यंत पोहोचण्यास आणि डिजिटल लक्ष मोजता येणाऱ्या वाढीत बदलण्यास मदत करतो.",
                )}
              </p>
              <div
                className="mt-5 flex items-center justify-start sm:mt-6 lg:mt-7"
                data-testid="hero-cta-group"
              >
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex h-[52px] w-auto max-w-full select-none touch-manipulation items-center justify-between gap-5 overflow-hidden rounded-full bg-[#2165EC] bg-[linear-gradient(135deg,#286BF0_0%,#1959E5_100%)] pl-6 pr-2 text-[0.9375rem] font-semibold leading-[1.25] tracking-[-0.01em] text-white shadow-[0_8px_20px_-4px_rgba(33,101,236,0.24),0_2px_6px_-1px_rgba(25,89,229,0.16),inset_0_1px_0_rgba(255,255,255,0.18)] transition-[transform,box-shadow] duration-200 ease-out before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-[#0D39A8] before:opacity-0 before:transition-opacity before:duration-200 before:ease-out hover:-translate-y-[1.5px] hover:shadow-[0_12px_26px_-4px_rgba(25,89,229,0.32),0_4px_10px_-2px_rgba(25,89,229,0.18),inset_0_1px_0_rgba(255,255,255,0.22)] hover:before:opacity-[0.18] active:translate-y-0 active:scale-[0.98] active:shadow-[0_4px_12px_-2px_rgba(25,89,229,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] active:before:opacity-[0.26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165EC] focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:h-[56px] sm:min-w-[206px] sm:gap-6 sm:pl-7 sm:pr-[9px] sm:text-base"
                >
                  <span className="relative z-10 whitespace-nowrap">
                    {t("Contact Us", "संपर्क करा")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white/[0.16] transition-colors duration-200 ease-out group-hover:bg-white/[0.22] motion-reduce:transition-none sm:h-[38px] sm:w-[38px]"
                  >
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.9}
                      className="h-[17px] w-[17px] text-white transition-transform duration-200 ease-out group-hover:translate-x-[2.5px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
