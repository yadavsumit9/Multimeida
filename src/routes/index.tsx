import { useEffect, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Header } from "@/components/vevanta/Header";
import { Hero } from "@/components/vevanta/Hero";
import { Stories } from "@/components/vevanta/Stories";
import { CinematicPhotoGallery } from "@/components/vevanta/CinematicPhotoGallery";
import { Services } from "@/components/vevanta/Services";
import { About } from "@/components/vevanta/About";
import { AboutContact } from "@/components/vevanta/AboutContact";
import { Footer } from "@/components/vevanta/Footer";
import { CONTACT_INFO, scrollToSectionById, WHATSAPP_CONTACT_URL } from "@/lib/contact";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Website Agency in Jalgaon | Multimedia Marketing" },
      {
        name: "description",
        content:
          "Multimedia Marketing is a website agency in Jalgaon offering web development, web design, social media marketing, reels, branding and digital ads.",
      },
      { property: "og:title", content: "Website Agency in Jalgaon | Multimedia Marketing" },
      {
        property: "og:description",
        content:
          "Web development in Jalgaon, creative content and digital marketing designed to turn attention into measurable business growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://multimediamarketing.in/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://multimediamarketing.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": "https://multimediamarketing.in/#business",
              name: "Multimedia Marketing",
              url: "https://multimediamarketing.in/",
              telephone: CONTACT_INFO.phoneDisplay,
              email: CONTACT_INFO.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Near MB Zawar Classes, Ring Road",
                addressLocality: "Jalgaon",
                addressRegion: "Maharashtra",
                postalCode: "425001",
                addressCountry: "IN",
              },
              areaServed: { "@type": "City", name: "Jalgaon" },
              sameAs: ["https://www.instagram.com/multimedia.marketing_1"],
            },
            {
              "@type": "WebSite",
              "@id": "https://multimediamarketing.in/#website",
              url: "https://multimediamarketing.in/",
              name: "Multimedia Marketing",
              publisher: { "@id": "https://multimediamarketing.in/#business" },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const t = useT();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => {
      scrollToSectionById(hash);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />

        <Stories />
        <CinematicPhotoGallery />
        <About />
        <Services />
        <AboutContact />
      </main>

      <Footer hideCta />

      <a
        href={WHATSAPP_CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Chat on WhatsApp", "व्हॉट्सॲपवर चॅट करा")}
        style={
          { background: "#25D366", "--glow-color": "rgba(37, 211, 102, 0.6)" } as CSSProperties
        }
        className="social-glow fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 grid h-12 w-12 place-items-center rounded-full text-white transition-transform duration-300 hover:-translate-y-1 hover:scale-105 md:bottom-5 md:right-5 md:h-14 md:w-14"
      >
        {/* Call icon */}
        <Phone className="h-6 w-6 md:h-7 md:w-7" strokeWidth={2.2} />
      </a>
    </div>
  );
}
