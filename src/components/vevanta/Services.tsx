import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Fingerprint,
  Globe,
  PenTool,
  Share2,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { getLocalizedServices, type LocalizedService, type ServiceIconId } from "@/lib/services";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  "social-media": Share2,
  "content-reels": Clapperboard,
  "graphic-design": PenTool,
  "branding-identity": Fingerprint,
  "website-development": Globe,
  "digital-advertising": Target,
};

interface ServiceCardProps {
  service: LocalizedService;
  deliverablesHeading: string;
  isMarathi: boolean;
}

function ServiceCard({ service, deliverablesHeading, isMarathi }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.icon];
  const isOrange = service.accent === "orange";
  const isClickable = Boolean(service.href);

  const iconSurfaceClass = isOrange
    ? "border-accent/25 bg-[#FFF4E5] text-[#C86A08] group-hover:bg-[#FFEAD0]"
    : "border-primary/15 bg-[#EDF3FF] text-primary group-hover:bg-[#E1ECFF]";

  const checkColorClass = isOrange ? "text-[#C86A08]" : "text-primary";

  const surfaceBaseClass =
    "group flex h-full flex-col rounded-[20px] border border-border bg-card p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_22px_-16px_rgba(16,24,40,0.09)] sm:p-6 lg:p-7";

  const surfaceInteractionClass = isClickable
    ? "cursor-pointer transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_4px_12px_-2px_rgba(16,24,40,0.06),0_18px_36px_-18px_rgba(33,101,236,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F9FC] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    : "transition-[border-color,box-shadow] duration-200 ease-out hover:border-foreground/15 hover:shadow-[0_2px_8px_-2px_rgba(16,24,40,0.05),0_14px_28px_-16px_rgba(16,24,40,0.12)] motion-reduce:transition-none";

  const content = (
    <>
      <div className="flex items-start justify-between gap-4">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border transition-colors duration-200 sm:h-[52px] sm:w-[52px] motion-reduce:transition-none ${iconSurfaceClass}`}
        >
          <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
        </div>

        {isClickable && (
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border/80 bg-[#F7F9FC] text-muted-foreground transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-[#EDF3FF] group-hover:text-primary motion-reduce:transition-none"
          >
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              strokeWidth={1.9}
            />
          </span>
        )}
      </div>

      <h3 className="mt-4 text-[1.1875rem] font-semibold leading-[1.3] tracking-[-0.015em] text-foreground sm:mt-5 sm:text-[1.25rem] lg:text-[1.3125rem]">
        {service.title}
      </h3>

      <p className="mt-2 text-[0.9375rem] font-normal leading-[1.6] text-muted-foreground sm:mt-2.5 lg:min-h-[4.5rem]">
        {service.description}
      </p>

      <div aria-hidden="true" className="my-4 h-px w-full bg-border/80 sm:my-5" />

      <div className="flex-1">
        <p
          className={
            isMarathi
              ? "text-xs font-semibold tracking-normal text-muted-foreground"
              : "text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
          }
        >
          {deliverablesHeading}
        </p>

        <ul className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-2.5">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[0.875rem] font-medium leading-[1.45] text-foreground/90"
            >
              <Check
                aria-hidden="true"
                className={`mt-[3px] h-4 w-4 shrink-0 ${checkColorClass}`}
                strokeWidth={2.25}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <article className="h-full" data-testid={`service-card-${service.id}`}>
      {service.href ? (
        <a
          href={service.href}
          aria-label={service.title}
          className={`${surfaceBaseClass} ${surfaceInteractionClass}`}
        >
          {content}
        </a>
      ) : (
        <div className={`${surfaceBaseClass} ${surfaceInteractionClass}`}>{content}</div>
      )}
    </article>
  );
}

export function Services() {
  const lang = useLang();
  const t = useT();
  const isMarathi = lang === "mr";
  const services = getLocalizedServices(lang);
  const deliverablesHeading = t("What you get", "तुम्हाला काय मिळते");

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-y border-border/70 bg-[#F7F9FC] py-12 sm:py-20 md:scroll-mt-28 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        <div className="grid gap-3.5 sm:gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
          <div>
            <div className="flex items-center gap-3 text-primary">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 shrink-0 rounded-full bg-primary/70"
              />
              <span className="eyebrow font-semibold">{t("Our Services", "आमच्या सेवा")}</span>
            </div>

            <h2
              id="services-heading"
              className={`mt-3 text-balance text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:mt-3.5 sm:text-[2.25rem] lg:text-[2.75rem] ${
                isMarathi ? "" : "sm:max-w-[20ch]"
              }`}
            >
              {isMarathi ? (
                <>
                  तुमच्या ब्रँडच्या <span className="text-primary">वाढीसाठी</span> हवे ते सर्व
                  <span className="text-accent">.</span>
                </>
              ) : (
                <>
                  Everything your brand needs to <span className="text-primary">grow</span>
                  <span className="text-accent">.</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-[44ch] text-[0.9375rem] font-normal leading-[1.65] text-muted-foreground sm:text-base lg:justify-self-end lg:pb-1">
            {t(
              "One team for your entire online presence — from your logo to your ads, handled end to end.",
              "तुमच्या संपूर्ण ऑनलाइन उपस्थितीसाठी एकच टीम — लोगोपासून जाहिरातींपर्यंत सर्व काही एकाच ठिकाणी.",
            )}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              deliverablesHeading={deliverablesHeading}
              isMarathi={isMarathi}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
