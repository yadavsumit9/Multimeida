import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Code2,
  Gauge,
  LayoutTemplate,
  LifeBuoy,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Footer } from "@/components/vevanta/Footer";
import { Button } from "@/components/ui/button";
import workspaceImage from "@/assets/web-development-workspace.jpg";
import { PORTFOLIO, PORTFOLIO_MR } from "@/lib/portfolio";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";

export const Route = createFileRoute("/web-development")({
  head: () => ({
    meta: [
      { title: "Web Development in Jalgaon | Multimedia Marketing" },
      {
        name: "description",
        content:
          "Website development in Jalgaon for businesses that need responsive websites, e-commerce stores and conversion-focused digital experiences.",
      },
      { property: "og:title", content: "Web Development in Jalgaon | Multimedia Marketing" },
      {
        property: "og:description",
        content:
          "Fast, responsive web design in Jalgaon, built around your customers and business goals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/web-development" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/web-development" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Web Development in Jalgaon",
          serviceType: "Website design and development",
          url: "https://multimediamarketing.in/web-development",
          areaServed: { "@type": "City", name: "Jalgaon" },
          provider: {
            "@type": "ProfessionalService",
            name: "Multimedia Marketing",
            url: "https://multimediamarketing.in/",
          },
        }),
      },
    ],
  }),
  component: WebDevelopmentPage,
});

function WebDevelopmentPage() {
  const t = useT();
  const SERVICES = [
    {
      icon: LayoutTemplate,
      title: t("Business websites", "व्यावसायिक वेबसाइट्स"),
      copy: t(
        "Clear, professional websites that explain your value and turn visitors into enquiries.",
        "तुमची वैशिष्ट्ये स्पष्ट करणाऱ्या आणि भेट देणाऱ्यांचे चौकशीत रूपांतर करणाऱ्या व्यावसायिक वेबसाइट्स.",
      ),
      className: "md:col-span-2 md:row-span-2 bg-navy text-navy-foreground",
      iconClass: "bg-primary text-primary-foreground",
    },
    {
      icon: ShoppingBag,
      title: t("E-commerce", "ऑनलाइन विक्री"),
      copy: t(
        "Easy-to-manage online stores with smooth product discovery and checkout journeys.",
        "उत्पादने शोधण्यापासून खरेदी पूर्ण करण्यापर्यंत सोयीस्कर अनुभव देणारी आणि सहज व्यवस्थापित करता येणारी ऑनलाइन दुकाने.",
      ),
      className: "bg-card text-card-foreground",
      iconClass: "bg-accent/10 text-accent",
    },
    {
      icon: Smartphone,
      title: t("Responsive design", "सर्व उपकरणांसाठी डिझाइन"),
      copy: t(
        "A consistent experience designed for phones, tablets and desktops.",
        "फोन, टॅब्लेट आणि संगणकावर एकसारखा उत्तम अनुभव.",
      ),
      className: "bg-primary text-primary-foreground",
      iconClass: "bg-primary-foreground/15 text-primary-foreground",
    },
    {
      icon: Gauge,
      title: t("Speed & performance", "वेग आणि कार्यक्षमता"),
      copy: t(
        "Lean pages, optimized assets and strong foundations for a faster experience.",
        "वेगवान अनुभवासाठी हलकी पाने, योग्य आकाराची छायाचित्रे आणि मजबूत तांत्रिक पाया.",
      ),
      className: "bg-card text-card-foreground",
      iconClass: "bg-primary/10 text-primary",
    },
    {
      icon: Search,
      title: t("SEO foundations", "शोधयंत्रांसाठी मजबूत पाया"),
      copy: t(
        "Search-friendly structure, page metadata and content hierarchy from day one.",
        "पहिल्या दिवसापासून शोधयंत्रांना समजेल अशी रचना, पानांची माहिती आणि मजकुराची स्पष्ट मांडणी.",
      ),
      className: "bg-secondary text-secondary-foreground",
      iconClass: "bg-background text-primary",
    },
    {
      icon: LifeBuoy,
      title: t("Care & maintenance", "देखभाल आणि सहाय्य"),
      copy: t(
        "Reliable support for updates, improvements and the next stage of your growth.",
        "अद्ययावत माहिती, सुधारणा आणि व्यवसायाच्या पुढील टप्प्यासाठी विश्वासार्ह सहाय्य.",
      ),
      className: "md:col-span-2 bg-card text-card-foreground",
      iconClass: "bg-accent/10 text-accent",
    },
  ];
  const PROCESS = [
    [
      "01",
      t("Discover", "गरजा समजून घेणे"),
      t(
        "We understand your goals, audience, content and the result your website needs to deliver.",
        "तुमची उद्दिष्टे, ग्राहक, मजकूर आणि वेबसाइटमधून अपेक्षित परिणाम आम्ही समजून घेतो.",
      ),
    ],
    [
      "02",
      t("Plan", "नियोजन"),
      t(
        "We shape the pages, user journey and visual direction before development begins.",
        "निर्मिती सुरू करण्यापूर्वी पाने, ग्राहकांचा प्रवास आणि दृश्य मांडणी ठरवतो.",
      ),
    ],
    [
      "03",
      t("Design & build", "डिझाइन आणि निर्मिती"),
      t(
        "We create the interface, develop every page and refine it across screen sizes.",
        "मांडणी तयार करून प्रत्येक पान विकसित करतो आणि सर्व स्क्रीन आकारांसाठी सुधारतो.",
      ),
    ],
    [
      "04",
      t("Launch & support", "वेबसाइट सुरू करणे आणि सहाय्य"),
      t(
        "We complete final checks, launch confidently and stay available after handover.",
        "अंतिम तपासणीनंतर वेबसाइट सुरू करतो आणि हस्तांतरणानंतरही सहाय्यासाठी उपलब्ध राहतो.",
      ),
    ],
  ];
  const FIT = [
    t("A new website for your business", "तुमच्या व्यवसायासाठी नवीन वेबसाइट"),
    t("A redesign of an outdated website", "जुन्या वेबसाइटचे नवे डिझाइन"),
    t("A focused landing page for a campaign", "मोहिमेसाठी स्वतंत्र लक्षवेधी पान"),
    t("An online store built to sell clearly", "विक्रीसाठी सोयीस्कर ऑनलाइन दुकान"),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="eyebrow">{t("Web Development", "वेबसाइट निर्मिती")}</span>
              <span className="h-px w-12 bg-primary" />
            </div>
            <h1 className="mt-5 text-[2.125rem] font-medium leading-[1.06] sm:mt-6 sm:text-[2.6rem] md:text-7xl md:leading-[1.03] lg:text-[5.4rem]">
              {t(
                "Web development in Jalgaon that moves your",
                "जळगावमधील वेबसाइट निर्मिती जी नेईल तुमचा",
              )}
              <span className="text-primary"> {t("business forward", "व्यवसाय पुढे")}</span>
              <span className="text-accent">.</span>
            </h1>
            <div className="mt-8 grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {t(
                  "As a website agency in Jalgaon, we design and develop fast, responsive websites that make your business easy to understand, trust and choose.",
                  "जळगावमधील वेबसाइट संस्था म्हणून आम्ही वेगवान आणि सर्व उपकरणांवर उत्तम दिसणाऱ्या वेबसाइट्स तयार करतो. त्यामुळे ग्राहकांना तुमचा व्यवसाय समजणे, त्यावर विश्वास ठेवणे आणि त्याची निवड करणे सोपे जाते.",
                )}
              </p>
              <Button asChild size="lg" className="h-12 rounded-full px-6 shadow-primary">
                <Link to="/" hash="contact">
                  {t("Start a project", "प्रकल्पाची सुरुवात करा")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-12 overflow-hidden rounded-[24px] md:mt-16 md:rounded-[32px]">
            <img
              src={workspaceImage}
              alt={t(
                "A responsive business website displayed across desktop, laptop and mobile screens",
                "संगणक, लॅपटॉप आणि मोबाइल स्क्रीनवर दिसणारी व्यावसायिक वेबसाइट",
              )}
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/8]"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg bg-background/95 px-4 py-3 shadow-soft backdrop-blur md:bottom-7 md:left-7">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium">
                  {t("Built for every screen", "प्रत्येक स्क्रीनसाठी तयार")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("Clear. Fast. Easy to use.", "स्पष्ट. वेगवान. वापरण्यास सोपे.")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-secondary/60 py-12 sm:py-16 md:py-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <span className="eyebrow text-primary">
                  {t("What we build", "आम्ही काय तयार करतो")}
                </span>
                <h2 className="mt-5 text-3xl font-medium leading-tight md:text-5xl">
                  {t(
                    "Everything your website needs. Nothing it doesn’t.",
                    "तुमच्या वेबसाइटला आवश्यक ते सर्व. अनावश्यक काहीही नाही.",
                  )}
                </h2>
              </div>
              <p className="max-w-xl text-muted-foreground lg:justify-self-end">
                {t(
                  "Every project combines thoughtful design, reliable development and a clear path from first visit to action.",
                  "प्रत्येक प्रकल्पात विचारपूर्वक डिझाइन, विश्वासार्ह निर्मिती आणि पहिल्या भेटीपासून कृतीपर्यंतचा स्पष्ट मार्ग असतो.",
                )}
              </p>
            </div>

            <div className="mt-12 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className={`group rounded-lg border border-border p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift md:p-7 ${service.className}`}
                  >
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-md ${service.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-8 text-xl font-medium">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-75">{service.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 md:py-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <span className="eyebrow text-primary">{t("Our work", "आमचे काम")}</span>
                <h2 className="mt-5 text-3xl font-medium leading-tight md:text-5xl">
                  {t(
                    "Websites we have built for growing brands.",
                    "वाढणाऱ्या ब्रँड्ससाठी आम्ही तयार केलेल्या वेबसाइट्स.",
                  )}
                </h2>
              </div>
              <p className="max-w-xl text-muted-foreground lg:justify-self-end">
                {t(
                  "A look at the kind of websites we deliver — designed around each business, built to load fast and convert visitors into customers.",
                  "प्रत्येक व्यवसायाच्या गरजांनुसार डिझाइन केलेल्या, वेगाने उघडणाऱ्या आणि भेट देणाऱ्यांचे ग्राहकांत रूपांतर करणाऱ्या वेबसाइट्सची झलक.",
                )}
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {t(PORTFOLIO, PORTFOLIO_MR)
                .slice(0, 3)
                .map((project) => (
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
                    </div>
                  </a>
                ))}
            </div>

            <div className="mt-12 flex justify-center">
              <Button asChild size="lg" className="h-12 rounded-full px-7 shadow-primary">
                <Link to="/portfolio">
                  {t("View More", "आणखी पाहा")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 md:py-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="max-w-2xl">
              <span className="eyebrow text-primary">{t("How it works", "आमची कार्यपद्धती")}</span>
              <h2 className="mt-5 text-3xl font-medium md:text-5xl">
                {t(
                  "A clear path from idea to launch.",
                  "कल्पनेपासून वेबसाइट सुरू होईपर्यंतचा स्पष्ट प्रवास.",
                )}
              </h2>
            </div>
            <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map(([number, title, copy]) => (
                <div key={number}>
                  <span className="text-sm font-medium text-accent">{number}</span>
                  <h3 className="mt-5 text-xl font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[24px] bg-navy text-navy-foreground md:rounded-[32px] lg:grid-cols-2">
            <div className="p-7 md:p-12 lg:p-16">
              <span className="eyebrow text-primary-foreground/60">
                {t("A good fit for", "यासाठी योग्य")}
              </span>
              <h2 className="mt-5 text-3xl font-medium leading-tight md:text-5xl">
                {t("Your next digital move.", "तुमचे पुढचे डिजिटल पाऊल.")}
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-navy-foreground/65 md:text-base">
                {t(
                  "Whether you are starting fresh or improving what already exists, we build around your real business priorities.",
                  "नव्याने सुरुवात असो किंवा सध्याच्या वेबसाइटमध्ये सुधारणा, तुमच्या व्यावसायिक गरजांना आम्ही प्राधान्य देतो.",
                )}
              </p>
            </div>
            <div className="border-t border-navy-foreground/10 p-7 md:p-12 lg:border-l lg:border-t-0 lg:p-16">
              <ul className="space-y-5">
                {FIT.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm md:text-base">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex items-center gap-3 text-sm text-navy-foreground/70">
                <ShieldCheck className="h-5 w-5 text-accent" />
                {t(
                  "Thoughtful planning and transparent communication throughout.",
                  "संपूर्ण प्रक्रियेत विचारपूर्वक नियोजन आणि पारदर्शक संवाद.",
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/60 py-16 md:py-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow text-primary">
                {t("Have a website in mind?", "वेबसाइट तयार करण्याचा विचार आहे?")}
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium md:text-5xl">
                {t(
                  "Let’s turn the idea into a site that works.",
                  "तुमच्या कल्पनेतून परिणामकारक वेबसाइट घडवूया.",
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
