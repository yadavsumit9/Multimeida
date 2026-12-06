import type { Lang } from "./i18n";

export type ServiceAccent = "blue" | "orange";

export type ServiceIconId =
  | "social-media"
  | "content-reels"
  | "graphic-design"
  | "branding-identity"
  | "website-development"
  | "digital-advertising";

export interface LocalizedText {
  en: string;
  mr: string;
}

export interface ServiceItem {
  id: string;
  icon: ServiceIconId;
  accent: ServiceAccent;
  href?: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

export interface LocalizedService {
  id: string;
  icon: ServiceIconId;
  accent: ServiceAccent;
  href?: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "social-media-marketing",
    icon: "social-media",
    accent: "blue",
    href: "/social-media-marketing",
    title: {
      en: "Social Media Marketing",
      mr: "सोशल मीडिया मार्केटिंग",
    },
    description: {
      en: "Build a stronger social media presence with consistent content and audience engagement.",
      mr: "सातत्यपूर्ण कंटेंट आणि प्रेक्षक संवादातून सोशल मीडियावर तुमच्या ब्रँडची मजबूत उपस्थिती निर्माण करा.",
    },
    deliverables: [
      {
        en: "Social media account management",
        mr: "सोशल मीडिया अकाउंट व्यवस्थापन",
      },
      {
        en: "Content planning and posting",
        mr: "कंटेंट नियोजन आणि नियमित पोस्टिंग",
      },
      {
        en: "Instagram, Facebook & LinkedIn management",
        mr: "इन्स्टाग्राम, फेसबुक आणि लिंक्डइन व्यवस्थापन",
      },
      {
        en: "Audience engagement & growth strategies",
        mr: "प्रेक्षक संवाद आणि वाढीची रणनीती",
      },
    ],
  },
  {
    id: "content-reels-creation",
    icon: "content-reels",
    accent: "blue",
    title: {
      en: "Content & Reels Creation",
      mr: "कंटेंट आणि रील्स निर्मिती",
    },
    description: {
      en: "Capture attention with professional reels, videos and visual content created for your brand.",
      mr: "तुमच्या ब्रँडसाठी खास तयार केलेले व्यावसायिक रील्स, व्हिडिओ आणि व्हिज्युअल कंटेंटद्वारे लक्ष वेधून घ्या.",
    },
    deliverables: [
      {
        en: "Creative content concepts",
        mr: "सर्जनशील कंटेंट कल्पना",
      },
      {
        en: "Professional video & photo shoots",
        mr: "व्यावसायिक व्हिडिओ आणि फोटो चित्रीकरण",
      },
      {
        en: "Reel & video editing",
        mr: "रील आणि व्हिडिओ संपादन",
      },
      {
        en: "Short-form social media content",
        mr: "सोशल मीडियासाठी शॉर्ट-फॉर्म कंटेंट",
      },
    ],
  },
  {
    id: "graphic-design",
    icon: "graphic-design",
    accent: "orange",
    title: {
      en: "Graphic Design",
      mr: "ग्राफिक डिझाइन",
    },
    description: {
      en: "Make your business look professional and memorable with high-quality visual designs.",
      mr: "उच्च-दर्जाच्या व्हिज्युअल डिझाइन्सद्वारे तुमचा व्यवसाय व्यावसायिक आणि लक्षात राहणारा बनवा.",
    },
    deliverables: [
      {
        en: "Posters & promotional creatives",
        mr: "पोस्टर्स आणि जाहिरात क्रिएटिव्ह्स",
      },
      {
        en: "Social media graphics",
        mr: "सोशल मीडिया ग्राफिक्स",
      },
      {
        en: "Campaign designs",
        mr: "कॅम्पेन डिझाइन्स",
      },
      {
        en: "Packaging design",
        mr: "पॅकेजिंग डिझाइन",
      },
    ],
  },
  {
    id: "branding-identity",
    icon: "branding-identity",
    accent: "blue",
    title: {
      en: "Branding & Identity",
      mr: "ब्रँडिंग आणि ओळख",
    },
    description: {
      en: "Build a recognizable brand with a consistent and professional visual identity.",
      mr: "सुसंगत आणि व्यावसायिक व्हिज्युअल ओळखीद्वारे सहज ओळखता येणारा ब्रँड तयार करा.",
    },
    deliverables: [
      {
        en: "Professional logo design",
        mr: "व्यावसायिक लोगो डिझाइन",
      },
      {
        en: "Brand colour system",
        mr: "ब्रँड रंगसंगती प्रणाली",
      },
      {
        en: "Visual identity",
        mr: "संपूर्ण व्हिज्युअल ओळख",
      },
      {
        en: "Brand guidelines",
        mr: "ब्रँड मार्गदर्शक तत्त्वे",
      },
    ],
  },
  {
    id: "website-development",
    icon: "website-development",
    accent: "blue",
    title: {
      en: "Website Development",
      mr: "वेबसाइट डेव्हलपमेंट",
    },
    description: {
      en: "Create a fast, modern website that turns visitors into potential customers.",
      mr: "भेट देणाऱ्यांचे संभाव्य ग्राहकांमध्ये रूपांतर करणारी वेगवान आणि आधुनिक वेबसाइट तयार करा.",
    },
    deliverables: [
      {
        en: "Professional business websites",
        mr: "व्यावसायिक बिझनेस वेबसाइट्स",
      },
      {
        en: "High-quality landing pages",
        mr: "उच्च-दर्जाची लँडिंग पेजेस",
      },
      {
        en: "Mobile-friendly responsive design",
        mr: "मोबाइल-फ्रेंडली रिस्पॉन्सिव्ह डिझाइन",
      },
      {
        en: "SEO-ready website structure",
        mr: "एसईओ-अनुकूल वेबसाइट रचना",
      },
    ],
  },
  {
    id: "digital-advertising",
    icon: "digital-advertising",
    accent: "orange",
    title: {
      en: "Digital Advertising",
      mr: "डिजिटल जाहिरात",
    },
    description: {
      en: "Reach the right audience with targeted advertising designed to generate business opportunities.",
      mr: "व्यवसायाच्या संधी निर्माण करण्यासाठी तयार केलेल्या अचूक जाहिरातींद्वारे योग्य ग्राहकांपर्यंत पोहोचा.",
    },
    deliverables: [
      {
        en: "Meta advertising campaigns",
        mr: "मेटा जाहिरात मोहिमा",
      },
      {
        en: "Google advertising campaigns",
        mr: "गूगल जाहिरात मोहिमा",
      },
      {
        en: "Lead generation campaigns",
        mr: "लीड जनरेशन मोहिमा",
      },
      {
        en: "Campaign optimization",
        mr: "मोहीम ऑप्टिमायझेशन",
      },
    ],
  },
];

export function getLocalizedServices(lang: Lang): LocalizedService[] {
  return SERVICES.map((service) => {
    const base: LocalizedService = {
      id: service.id,
      icon: service.icon,
      accent: service.accent,
      title: service.title[lang],
      description: service.description[lang],
      deliverables: service.deliverables.map((item) => item[lang]),
    };
    if (service.href !== undefined) {
      base.href = service.href;
    }
    return base;
  });
}
