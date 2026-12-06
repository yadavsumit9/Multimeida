import portfolioEcommerce from "@/assets/portfolio-ecommerce.jpg";
import portfolioRestaurant from "@/assets/portfolio-restaurant.jpg";
import portfolioBusiness from "@/assets/portfolio-business.jpg";
import portfolioEducation from "@/assets/portfolio-education.jpg";
import portfolioGym from "@/assets/portfolio-gym.jpg";
import portfolioInterior from "@/assets/portfolio-interior.jpg";

// Placeholder projects — replace with real client work and live website URLs.
export type PortfolioProject = {
  image: string;
  alt: string;
  category: string;
  title: string;
  copy: string;
  url: string;
};

export const PORTFOLIO: PortfolioProject[] = [
  {
    image: portfolioEcommerce,
    alt: "E-commerce fashion store website mockup on a laptop",
    category: "E-commerce",
    title: "Fashion store built to sell",
    copy: "A clean online store with smooth product discovery, simple checkout and an easy-to-update catalogue.",
    url: "https://example.com/fashion-store",
  },
  {
    image: portfolioRestaurant,
    alt: "Restaurant website mockup on a laptop with menu and reservation sections",
    category: "Business website",
    title: "Restaurant with online reservations",
    copy: "A warm, appetising website with menu highlights, gallery and table booking that fills seats.",
    url: "https://example.com/restaurant",
  },
  {
    image: portfolioBusiness,
    alt: "Business consulting website mockup on a laptop",
    category: "Business website",
    title: "Consulting site that earns trust",
    copy: "A confident corporate presence with clear services, case studies and strong calls to action.",
    url: "https://example.com/consulting",
  },
  {
    image: portfolioEducation,
    alt: "Education institute website mockup on a laptop with course cards",
    category: "Education",
    title: "Institute with online admissions",
    copy: "Course listings, enquiry forms and clear admission steps that turn interest into sign-ups.",
    url: "https://example.com/institute",
  },
  {
    image: portfolioGym,
    alt: "Fitness gym website mockup on a laptop with membership plans",
    category: "Business website",
    title: "Gym with membership plans",
    copy: "A bold, energetic site that showcases trainers, classes and memberships that convert.",
    url: "https://example.com/gym",
  },
  {
    image: portfolioInterior,
    alt: "Interior design studio website mockup on a laptop",
    category: "Portfolio site",
    title: "Interior studio gallery",
    copy: "A visual-first portfolio that lets the work speak, with enquiry-ready contact journeys.",
    url: "https://example.com/interior-studio",
  },
];

export const PORTFOLIO_MR: PortfolioProject[] = [
  {
    image: portfolioEcommerce,
    alt: "लॅपटॉपवर दिसणारा फॅशन ऑनलाइन दुकानाच्या वेबसाइटचा नमुना",
    category: "ऑनलाइन विक्री",
    title: "विक्रीसाठी तयार केलेले फॅशन दुकान",
    copy: "उत्पादने सहज शोधता येणारे, सोपी खरेदी प्रक्रिया आणि सहज अद्ययावत करता येणारी उत्पादन सूची असलेले ऑनलाइन दुकान.",
    url: "https://example.com/fashion-store",
  },
  {
    image: portfolioRestaurant,
    alt: "मेनू आणि आरक्षण विभाग असलेल्या रेस्टॉरंट वेबसाइटचा लॅपटॉपवरील नमुना",
    category: "व्यावसायिक वेबसाइट",
    title: "ऑनलाइन आरक्षण असलेले रेस्टॉरंट",
    copy: "खाद्यपदार्थांची माहिती, छायाचित्रे आणि टेबल आरक्षणाची सुविधा असलेली आकर्षक वेबसाइट.",
    url: "https://example.com/restaurant",
  },
  {
    image: portfolioBusiness,
    alt: "व्यवसाय सल्लागार वेबसाइटचा लॅपटॉपवरील नमुना",
    category: "व्यावसायिक वेबसाइट",
    title: "विश्वास निर्माण करणारी सल्लागार वेबसाइट",
    copy: "स्पष्ट सेवांची माहिती, प्रकल्पांचे अनुभव आणि संपर्काचे प्रभावी पर्याय असलेली व्यावसायिक वेबसाइट.",
    url: "https://example.com/consulting",
  },
  {
    image: portfolioEducation,
    alt: "अभ्यासक्रमांची माहिती असलेल्या शिक्षण संस्थेच्या वेबसाइटचा लॅपटॉपवरील नमुना",
    category: "शिक्षण",
    title: "ऑनलाइन प्रवेश सुविधा असलेली संस्था",
    copy: "अभ्यासक्रमांची सूची, चौकशी अर्ज आणि स्पष्ट प्रवेश प्रक्रिया यांमुळे उत्सुक विद्यार्थ्यांना प्रवेश घेणे सोपे जाते.",
    url: "https://example.com/institute",
  },
  {
    image: portfolioGym,
    alt: "सभासद योजनांसह व्यायामशाळेच्या वेबसाइटचा लॅपटॉपवरील नमुना",
    category: "व्यावसायिक वेबसाइट",
    title: "सभासद योजना असलेली व्यायामशाळा",
    copy: "प्रशिक्षक, वर्ग आणि सभासद योजनांची माहिती देणारी उत्साहपूर्ण आणि प्रभावी वेबसाइट.",
    url: "https://example.com/gym",
  },
  {
    image: portfolioInterior,
    alt: "इंटेरिअर डिझाइन स्टुडिओच्या वेबसाइटचा लॅपटॉपवरील नमुना",
    category: "प्रकल्प प्रदर्शन वेबसाइट",
    title: "इंटेरिअर स्टुडिओची चित्रदालन वेबसाइट",
    copy: "कामाला ठळकपणे दाखवणारे चित्रदालन आणि चौकशीसाठी सोपे संपर्क पर्याय असलेली वेबसाइट.",
    url: "https://example.com/interior-studio",
  },
];
