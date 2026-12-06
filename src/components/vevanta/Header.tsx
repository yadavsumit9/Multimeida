import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo, BrandWordmark, type BrandLogoVariant } from "./BrandLogo";
import { LangSwitch, useT } from "@/lib/i18n";
import { handleHomepageAnchorClick, WHATSAPP_CONTACT_URL } from "@/lib/contact";

const NAV: { label: string; mr: string; href: string; hash?: string }[] = [
  { label: "Home", mr: "मुख्यपृष्ठ", href: "/" },
  { label: "About", mr: "आमच्याबद्दल", href: "/#about", hash: "about" },
  { label: "Services", mr: "सेवा", href: "/#services", hash: "services" },
  { label: "Web Development", mr: "वेब डेव्हलपमेंट", href: "/web-development" },
  { label: "Learn", mr: "शिका", href: "/learn" },
];

export function Wordmark({ className = "w-[144px]" }: { className?: string }) {
  return <BrandWordmark className={className} />;
}

export function Logo({
  variant = "header",
  className = "",
  onClick,
}: {
  variant?: BrandLogoVariant;
  className?: string;
  onClick?: () => void;
}) {
  return <BrandLogo variant={variant} className={className} onClick={onClick} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-3 z-40 px-3 md:top-5 md:px-6">
      <div className="relative mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2.5 rounded-full border border-border bg-background pl-3.5 pr-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] md:h-[72px] md:gap-3 md:pl-5 md:pr-3">
        <BrandLogo variant="header" />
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
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={t("Open menu", "मेनू उघडा")}
          className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:ml-0 lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col bg-background transition-all duration-300 lg:hidden ${open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between gap-3 px-4 sm:px-5 md:px-8">
          <BrandLogo variant="drawer" onClick={() => setOpen(false)} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t("Close menu", "मेनू बंद करा")}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-0.5 overflow-y-auto px-5 sm:px-6">
          {NAV.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              tabIndex={open ? undefined : -1}
              onClick={(e) => {
                if (item.hash) {
                  handleHomepageAnchorClick(e, item.hash, () => setOpen(false));
                } else {
                  setOpen(false);
                }
              }}
              style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              className={`flex min-h-[56px] items-baseline gap-4 border-b border-border py-3.5 text-[1.625rem] font-medium tracking-[-0.02em] transition-all duration-300 sm:py-4 sm:text-3xl ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <span className="text-xs font-medium text-muted-foreground">0{i + 1}</span>
              {t(item.label, item.mr)}
            </a>
          ))}
        </nav>
        <div className="shrink-0 space-y-4 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{t("Language", "भाषा")}</span>
            <LangSwitch />
          </div>
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? undefined : -1}
            onClick={() => setOpen(false)}
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-[0.9375rem] font-medium text-primary-foreground"
          >
            {t("Contact Us", "संपर्क करा")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
