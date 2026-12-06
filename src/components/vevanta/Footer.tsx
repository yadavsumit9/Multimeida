import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { LangSwitch, useT } from "@/lib/i18n";
import { handleHomepageAnchorClick, WHATSAPP_CONTACT_URL } from "@/lib/contact";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/web-development" },
      { label: "Social Media Marketing", href: "/social-media-marketing" },
      { label: "Branding & Design", href: "/#services" },
      { label: "Ad Campaigns", href: "/#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Learn", href: "/learn" },
      { label: "Client Stories", href: "/#stories" },
      { label: "Our Services", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

const SOCIALS: { label: string; href: string; path: string }[] = [
  {
    label: "X",
    href: "#",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/multimedia.marketing_1",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_CONTACT_URL,
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
];

const MR: Record<string, string> = {
  Services: "सेवा",
  "Web Development": "वेब डेव्हलपमेंट",
  "Social Media Marketing": "सोशल मीडिया मार्केटिंग",
  "Branding & Design": "ब्रँडिंग आणि डिझाइन",
  "Ad Campaigns": "जाहिरात मोहिमा",
  Resources: "संसाधने",
  Learn: "शिका",
  "Client Stories": "ग्राहक कथा",
  "Our Services": "आमच्या सेवा",
  Company: "कंपनी",
  About: "आमच्याबद्दल",
  Contact: "संपर्क",
  "Privacy Policy": "गोपनीयता धोरण",
  "Terms of Service": "सेवा अटी",
  "Cookies Settings": "कुकी सेटिंग्ज",
};

export function Footer({ hideCta = false }: { hideCta?: boolean }) {
  const t = useT();
  const tr = (k: string) => t(k, MR[k] ?? k);
  return (
    <footer
      className={
        hideCta ? "bg-secondary/60 pt-8 sm:pt-10 md:pt-14" : "bg-secondary/60 pt-14 md:pt-20"
      }
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        {/* CTA card — shown on subpages where the homepage AboutContact form is not present */}
        {!hideCta && (
          <div
            className="relative overflow-hidden rounded-[24px] px-5 py-12 text-center text-navy-foreground sm:rounded-[28px] sm:px-6 sm:py-14 md:rounded-[36px] md:py-20"
            style={
              {
                background:
                  "radial-gradient(90% 70% at 50% -20%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 45%, transparent 70%), linear-gradient(180deg, var(--navy) 0%, color-mix(in oklab, var(--navy) 55%, black) 100%)",
              } as CSSProperties
            }
          >
            <h2 className="text-2xl font-medium tracking-[-0.02em] md:text-4xl">
              {t("Ready to grow your brand?", "तुमचा ब्रँड वाढवायला तयार आहात?")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-foreground/70 md:text-base">
              {t(
                "Join 200+ brands that trust Multimedia Marketing to turn digital attention into measurable growth.",
                "डिजिटल लक्ष मोजता येणाऱ्या वाढीत बदलण्यासाठी मल्टिमीडिया मार्केटिंगवर विश्वास ठेवणाऱ्या 200+ ब्रँड्समध्ये सामील व्हा.",
              )}
            </p>
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5 sm:mt-8"
            >
              {t("Contact Us", "संपर्क करा")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}

        {/* Footer card */}
        <div
          className={`${hideCta ? "" : "mt-5 sm:mt-6 md:mt-10"} rounded-[22px] border border-border bg-card p-6 shadow-soft sm:rounded-[28px] sm:p-8 md:rounded-[32px] md:p-12`}
        >
          <div className="grid gap-9 sm:gap-10 lg:grid-cols-[1.1fr_1.6fr] lg:gap-12">
            <div>
              <BrandLogo variant="footer" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground sm:mt-5">
                {t(
                  "Advertising & branding — making brands impossible to ignore, and turning digital attention into measurable growth.",
                  "जाहिरात आणि ब्रँडिंग — ब्रँड्सना दुर्लक्ष करणे अशक्य बनवणे आणि डिजिटल लक्ष मोजता येणाऱ्या वाढीत बदलणे.",
                )}
              </p>
              <div className="mt-5 flex items-center gap-2.5 sm:mt-6 md:gap-4">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(
                      s.label,
                      (
                        {
                          Instagram: "इन्स्टाग्राम",
                          WhatsApp: "व्हॉट्सॲप",
                          Facebook: "फेसबुक",
                          X: "एक्स",
                        } as Record<string, string>
                      )[s.label] ?? s.label,
                    )}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-secondary/40 text-foreground/70 transition-colors hover:text-foreground md:h-auto md:w-auto md:border-0 md:bg-transparent md:text-foreground/60"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px] fill-current"
                      aria-hidden="true"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
              <LangSwitch className="mt-5 sm:mt-6" />
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-8 lg:justify-items-end">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="text-sm font-medium text-foreground">{tr(col.title)}</h3>
                  <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-3">
                    {col.links.map((l) => {
                      const hashMatch = l.href.startsWith("/#") ? l.href.slice(2) : undefined;
                      return (
                        <li key={l.label}>
                          <a
                            href={l.href}
                            onClick={
                              hashMatch ? (e) => handleHomepageAnchorClick(e, hashMatch) : undefined
                            }
                            className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-foreground md:py-0"
                          >
                            {tr(l.label)}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3.5 border-t border-border pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="text-xs text-muted-foreground">
              {t("© 2026 Multimedia Marketing.", "© २०२६ मल्टिमीडिया मार्केटिंग.")}{" "}
              {t("All rights reserved.", "सर्व हक्क राखीव.")}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-6">
              {["Privacy Policy", "Terms of Service", "Cookies Settings"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="inline-block py-0.5 text-xs text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline md:py-0"
                >
                  {tr(l)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Giant watermark */}
      <div className="overflow-hidden pb-10 md:pb-0">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap text-center text-[19vw] font-medium leading-[0.85] tracking-[-0.04em] text-foreground/[0.05] sm:text-[21vw] md:text-[15rem]"
          style={{ transform: "translateY(22%)" }}
        >
          {t("Multimedia", "मल्टिमीडिया")}
        </p>
      </div>
    </footer>
  );
}
