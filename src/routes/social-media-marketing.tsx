import { useT } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  MessageCircle,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Footer } from "@/components/vevanta/Footer";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";

export const Route = createFileRoute("/social-media-marketing")({
  head: () => ({
    meta: [
      { title: "Social Media Marketing Services — Multimedia Marketing" },
      {
        name: "description",
        content:
          "Social media marketing services by Multimedia Marketing: strategy, content, reels, community management and paid campaigns that grow your brand.",
      },
      { property: "og:title", content: "Social Media Marketing Services — Multimedia Marketing" },
      {
        property: "og:description",
        content: "Strategy, content, reels and paid campaigns that turn followers into customers.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/social-media-marketing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/social-media-marketing" }],
  }),
  component: SocialMediaMarketing,
});

function SocialMediaMarketing() {
  const t = useT();
  const SERVICES = [
    {
      icon: Target,
      title: t("Social Media Strategy", "सोशल मीडिया रणनीती"),
      text: t(
        "A clear monthly plan built around your audience, your goals and the platforms that actually matter for your business.",
        "तुमचे ग्राहक, उद्दिष्टे आणि व्यवसायासाठी महत्त्वाचे सोशल मीडिया मंच लक्षात घेऊन तयार केलेली मासिक योजना.",
      ),
    },
    {
      icon: CalendarCheck,
      title: t("Content Planning & Posting", "कंटेंट नियोजन आणि पोस्टिंग"),
      text: t(
        "Consistent, on-brand posts, carousels and stories — planned, designed and published for you on a reliable schedule.",
        "तुमच्या ब्रँडशी सुसंगत पोस्ट्स, चित्रमालिका आणि स्टोरीजचे नियोजन, डिझाइन आणि ठरलेल्या वेळापत्रकानुसार प्रकाशन.",
      ),
    },
    {
      icon: TrendingUp,
      title: t("Reels & Short-Form Video", "रील्स आणि लघु व्हिडिओ"),
      text: t(
        "Scroll-stopping reels and short videos scripted, shot and edited to grow reach and bring new followers to your page.",
        "लोकांचे लक्ष वेधून घेणाऱ्या रील्स आणि लघु व्हिडिओंचे लेखन, चित्रीकरण आणि संपादन करून पोहोच व फॉलोअर्स वाढवतो.",
      ),
    },
    {
      icon: MessageCircle,
      title: t("Community Management", "प्रेक्षकांशी संवादाचे व्यवस्थापन"),
      text: t(
        "We reply to comments and messages, keep your page active and turn everyday interactions into real enquiries.",
        "प्रतिक्रिया आणि संदेशांना उत्तरे देतो, तुमचे पान सक्रिय ठेवतो आणि रोजच्या संवादाचे प्रत्यक्ष चौकशीत रूपांतर करतो.",
      ),
    },
    {
      icon: BarChart3,
      title: t("Paid Social Campaigns", "सशुल्क सोशल मीडिया मोहिमा"),
      text: t(
        "Targeted Instagram and Facebook ads that put your brand in front of the right people and track every rupee spent.",
        "योग्य लोकांपर्यंत तुमचा ब्रँड पोहोचवणाऱ्या इन्स्टाग्राम आणि फेसबुक जाहिराती; खर्च झालेल्या प्रत्येक रुपयाचा हिशोब.",
      ),
    },
    {
      icon: Users,
      title: t("Growth & Reporting", "वाढ आणि अहवाल"),
      text: t(
        "Simple monthly reports showing follower growth, reach and leads — so you always know what your marketing is doing.",
        "फॉलोअर्सची वाढ, पोहोच आणि चौकशी दर्शवणारे सोपे मासिक अहवाल. त्यामुळे तुमच्या मार्केटिंगचे परिणाम तुम्हाला स्पष्टपणे समजतात.",
      ),
    },
  ];
  const STEPS = [
    {
      n: "01",
      title: t("Audit & Goals", "आढावा आणि उद्दिष्टे"),
      text: t(
        "We review your current presence and agree on clear, measurable goals.",
        "तुमच्या सध्याच्या उपस्थितीचा आढावा घेऊन स्पष्ट आणि मोजता येणारी उद्दिष्टे ठरवतो.",
      ),
    },
    {
      n: "02",
      title: t("Strategy & Calendar", "रणनीती आणि वेळापत्रक"),
      text: t(
        "You get a content plan and posting calendar tailored to your brand.",
        "तुमच्या ब्रँडनुसार कंटेंट योजना आणि पोस्टिंगचे वेळापत्रक मिळते.",
      ),
    },
    {
      n: "03",
      title: t("Create & Publish", "निर्मिती आणि प्रकाशन"),
      text: t(
        "We design, shoot and publish content while you focus on your business.",
        "तुम्ही व्यवसायावर लक्ष केंद्रित करा; आम्ही कंटेंटचे डिझाइन, चित्रीकरण आणि प्रकाशन करतो.",
      ),
    },
    {
      n: "04",
      title: t("Report & Improve", "अहवाल आणि सुधारणा"),
      text: t(
        "Monthly reports show what worked, and we double down on it.",
        "मासिक अहवालातून यशस्वी उपाय समजतात आणि त्यावर अधिक भर देतो.",
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-16 text-center md:px-8 md:pb-24 md:pt-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {t("Social Media Marketing", "सोशल मीडिया मार्केटिंग")}
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-medium tracking-[-0.02em] md:text-6xl">
            {t(
              "Social media that turns followers into customers",
              "फॉलोअर्सचे ग्राहकांत रूपांतर करणारे सोशल मीडिया",
            )}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            {t(
              "Strategy, content, reels and paid campaigns — handled end to end so your brand stays active, visible and growing every single week.",
              "रणनीती, कंटेंट, रील्स आणि सशुल्क मोहिमांचे संपूर्ण व्यवस्थापन. त्यामुळे तुमचा ब्रँड दर आठवड्याला सक्रिय राहतो, लोकांपर्यंत पोहोचतो आणि वाढतो.",
            )}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              hash="contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-primary"
            >
              {t("Get Started", "सुरुवात करा")}{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {t("View All Services", "सर्व सेवा पाहा")}
            </a>
          </div>
        </section>

        {/* Services grid */}
        <section className="bg-muted py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-medium tracking-[-0.02em] md:text-4xl">
              {t("What's included", "काय समाविष्ट आहे")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground md:text-base">
              {t(
                "Everything your social presence needs, under one roof.",
                "तुमच्या सोशल मीडिया उपस्थितीसाठी आवश्यक ते सर्व, एकाच ठिकाणी.",
              )}
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.title}
                  className="rounded-3xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_40px_rgb(0,0,0,0.08)]"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-center text-2xl font-medium tracking-[-0.02em] md:text-4xl">
            {t("How we work", "आम्ही कसे काम करतो")}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-3xl border border-border p-7">
                <span className="text-sm font-medium text-primary">{s.n}</span>
                <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1240px] px-5 pb-20 md:px-8 md:pb-28">
          <div className="rounded-[28px] bg-navy px-6 py-14 text-center text-navy-foreground md:rounded-[36px] md:py-20">
            <h2 className="text-2xl font-medium tracking-[-0.02em] md:text-4xl">
              {t("Ready to grow on social media?", "सोशल मीडियावर वाढण्यासाठी तयार आहात?")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-navy-foreground/70 md:text-base">
              {t(
                "Tell us about your brand and we'll send you a plan within 24 hours.",
                "तुमच्या ब्रँडबद्दल सांगा. आम्ही २४ तासांत योजना पाठवू.",
              )}
            </p>
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5"
            >
              {t("Contact Us", "संपर्क करा")} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
