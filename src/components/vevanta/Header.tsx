import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import iconMark from "@/assets/multi-icon.png.asset.json";
import wordmarkImg from "@/assets/multi-wordmark.png.asset.json";
import { LangSwitch, useT } from "@/lib/i18n";
import { handleHomepageAnchorClick, WHATSAPP_CONTACT_URL } from "@/lib/contact";

const NAV: { label: string; mr: string; href: string; hash?: string }[] = [
  { label: "Home", mr: "मुख्यपृष्ठ", href: "/" },
  { label: "About", mr: "आमच्याबद्दल", href: "/#about", hash: "about" },
  { label: "Services", mr: "सेवा", href: "/#services", hash: "services" },
  { label: "Web Development", mr: "वेब डेव्हलपमेंट", href: "/web-development" },
  { label: "Learn", mr: "शिका", href: "/learn" },
];

export function Wordmark({ className = "h-7" }: { className?: string }) {
  const t = useT();

  return (
    <img
      src={wordmarkImg.url}
      alt={t("Multimedia Marketing", "मल्टिमीडिया मार्केटिंग")}
      width={1388}
      height={314}
      className={`w-auto ${className}`}
    />
  );
}

export function Logo() {
  const t = useT();

  return (
    <a
      href="/"
      className="flex items-center gap-3"
      aria-label={t("Multimedia Marketing home", "मल्टिमीडिया मार्केटिंग मुख्यपृष्ठ")}
    >
      <img
        src={iconMark.url}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1920}
        className="h-9 w-auto md:h-11"
      />
      <Wordmark className="h-8 md:h-9" />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-3 z-40 px-3 md:top-5 md:px-6">
      <div className="relative mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full border border-border bg-background pl-4 pr-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] md:pl-6 md:pr-3 md:h-[72px] md:pl-6 md:pr-3">
        {/* Mobile: logo left, wordmark centered, menu right */}
        <a
          href="/"
          className="lg:hidden"
          aria-label={t("Multimedia Marketing home", "मल्टिमीडिया मार्केटिंग मुख्यपृष्ठ")}
        >
          <img
            src={iconMark.url}
            alt={t("Multimedia Marketing", "मल्टिमीडिया मार्केटिंग")}
            width={1920}
            height={1920}
            className="h-11 w-auto"
          />
        </a>
        <a
          href="/"
          className="absolute left-1/2 -translate-x-1/2 lg:hidden"
          aria-label={t("Multimedia Marketing home", "मल्टिमीडिया मार्केटिंग मुख्यपृष्ठ")}
        >
          <Wordmark />
        </a>
        <div className="hidden lg:block">
          <Logo />
        </div>
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {NAV.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={
                item.hash ? (e) => handleHomepageAnchorClick(e, item.hash as string) : undefined
              }
              className={`text-sm font-normal transition-colors hover:text-primary ${i === 0 ? "text-foreground" : "text-muted-foreground"}`}
            >
              {t(item.label, item.mr)}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch />
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-medium text-navy-foreground transition-all hover:-translate-y-0.5 hover:bg-primary hover:shadow-primary lg:inline-flex"
          >
            {t("Contact Us", "संपर्क करा")}{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label={t("Open menu", "मेनू उघडा")}
          className="ml-auto grid h-12 w-12 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary lg:ml-0 lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 flex flex-col bg-background transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="flex h-20 items-center justify-between px-5 md:px-8">
          <Logo />
          <button
            onClick={() => setOpen(false)}
            aria-label={t("Close menu", "मेनू बंद करा")}
            className="grid h-12 w-12 place-items-center rounded-full bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
          {NAV.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                if (item.hash) {
                  handleHomepageAnchorClick(e, item.hash, () => setOpen(false));
                } else {
                  setOpen(false);
                }
              }}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              className={`flex items-baseline gap-4 border-b border-border py-4 text-3xl font-medium tracking-[-0.02em] transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <span className="text-xs font-medium text-muted-foreground">0{i + 1}</span>
              {t(item.label, item.mr)}
            </a>
          ))}
        </nav>
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{t("Language", "भाषा")}</span>
            <LangSwitch />
          </div>
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-medium text-primary-foreground"
          >
            {t("Contact Us", "संपर्क करा")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
