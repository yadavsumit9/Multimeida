import type { MouseEvent } from "react";
import type { Lang } from "./i18n";

export const WHATSAPP_CONTACT_URL = "https://wa.me/919226112790?text=Hello" as const;

export const CONTACT_INFO = {
  businessName: "Multimedia Marketing",
  phoneDisplay: "+91 92261 12790",
  phoneHref: "tel:+919226112790",
  whatsappHref: WHATSAPP_CONTACT_URL,
  email: "contact@multimediamarketing.in",
  emailHref: "mailto:contact@multimediamarketing.in",
  websiteUrl: "https://multimediamarketing.in/",
  addressEn: "Near MB Zawar Classes, Ring Road, Jalgaon, Maharashtra – 425001, India.",
  addressMr: "एमबी झंवर क्लासेसजवळ, रिंग रोड, जळगाव, महाराष्ट्र – ४२५००१, भारत.",
  mapsLink: "https://maps.app.goo.gl/T5FFoSJtDQVHkdnL8",
  // Verified Multimedia Marketing place pin in clean standard map view (!5e0!)
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232.48833435232496!2d75.55452408214757!3d21.006134866514497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd90f94b9d1727b%3A0xdfbce919c3f1dc1b!2sMultimedia%20Marketing!5e0!3m2!1sen!2sin!4v1791188506465!5m2!1sen!2sin",
} as const;

export interface ServiceOption {
  value: string;
  labelEn: string;
  labelMr: string;
}

export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  {
    value: "Social Media Marketing",
    labelEn: "Social Media Marketing",
    labelMr: "सोशल मीडिया मार्केटिंग",
  },
  {
    value: "Content & Reels Creation",
    labelEn: "Content & Reels Creation",
    labelMr: "कंटेंट आणि रील्स निर्मिती",
  },
  {
    value: "Graphic Design",
    labelEn: "Graphic Design",
    labelMr: "ग्राफिक डिझाइन",
  },
  {
    value: "Branding & Identity",
    labelEn: "Branding & Identity",
    labelMr: "ब्रँडिंग आणि ओळख",
  },
  {
    value: "Website Development",
    labelEn: "Website Development",
    labelMr: "वेबसाइट निर्मिती",
  },
  {
    value: "Digital Advertising",
    labelEn: "Digital Advertising",
    labelMr: "डिजिटल जाहिरात",
  },
  {
    value: "Something else",
    labelEn: "Something else",
    labelMr: "इतर सेवा",
  },
];

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactInput(values: ContactFormValues): string {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) return "Please enter your name.";
  if (!email || !EMAIL_RE.test(email)) return "Please enter a valid email address.";
  if (!message) return "Please write a short message.";
  return "";
}

const ERROR_TRANSLATIONS_MR: Record<string, string> = {
  "Please enter your name.": "कृपया तुमचे नाव लिहा.",
  "Please enter a valid email address.": "कृपया योग्य ईमेल पत्ता लिहा.",
  "Please write a short message.": "कृपया थोडक्यात संदेश लिहा.",
  "Something went wrong. Please try again.": "काहीतरी अडचण आली. कृपया पुन्हा प्रयत्न करा.",
  "We couldn't send your message right now. Please try again or reach us on WhatsApp.":
    "सध्या तुमचा संदेश पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा किंवा व्हॉट्सॲपवर संपर्क करा.",
  "Something went wrong on our end. You can try refreshing or head back home.":
    "आमच्याकडे काही अडचण आली आहे. पुन्हा प्रयत्न करा किंवा मुख्यपृष्ठावर जा.",
};

export function translateContactError(error: string, lang: Lang): string {
  if (lang !== "mr") return error;
  return (
    ERROR_TRANSLATIONS_MR[error] ??
    "संदेश पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा किंवा आमच्याशी संपर्क करा."
  );
}

export function scrollToSectionById(id: string): boolean {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
  return true;
}

export function handleHomepageAnchorClick(
  event: MouseEvent<HTMLAnchorElement>,
  hash: string,
  onAfterTrigger?: () => void,
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  onAfterTrigger?.();

  if (typeof window !== "undefined" && window.location.pathname === "/") {
    const cleanHash = hash.replace(/^#/, "");
    if (scrollToSectionById(cleanHash)) {
      event.preventDefault();
      const nextUrl = `/#${cleanHash}`;
      if (window.location.hash !== `#${cleanHash}`) {
        window.history.pushState(null, "", nextUrl);
      }
    }
  }
}
