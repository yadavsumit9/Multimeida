import learnWebsite from "@/assets/learn-website.jpg";
import learnSocial from "@/assets/learn-social.jpg";
import learnAds from "@/assets/learn-ads.jpg";

export type PostSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
  intro: string;
  sections: PostSection[];
  takeaways: string[];
};

export const POSTS: Post[] = [
  {
    slug: "why-your-business-needs-a-website",
    title: "Why Every Growing Business Needs a Website in 2026",
    category: "Web Development",
    excerpt:
      "Customers search online before they ever call you. Here is why a proper website is still the most important business asset you can own.",
    date: "October 2, 2026",
    readTime: "5 min read",
    image: learnWebsite,
    alt: "A professional business website displayed on a laptop on a bright desk",
    intro:
      "Before someone calls you, visits your shop or messages you on WhatsApp, they almost always search for you first. What they find in those few seconds decides whether they trust you or move on to a competitor. A website is not a luxury for growing businesses anymore — it is the front door of the business itself.",
    sections: [
      {
        heading: "Your website works when you are not",
        paragraphs: [
          "Social media pages are rented space. Algorithms change, reach drops and your followers may simply never see what you post. A website is the one place online that you fully own — your address, your design, your story, in exactly the way you want it told.",
          "It also works around the clock. A customer can browse your services at 11 PM, compare options, note your contact details and arrive at your doorstep the next morning already convinced. No staff member can do that shift for you.",
        ],
      },
      {
        heading: "Trust is built in seconds",
        paragraphs: [
          "When a business has no website, or has one that looks years old, customers quietly assume the business is equally behind. A clean, fast, modern website signals the opposite: organised, professional, and worth their money.",
          "Good photography, clear service pages, real examples of your work and one obvious way to contact you — these small details together do more for trust than any advertisement.",
        ],
      },
      {
        heading: "What a good business website includes",
        paragraphs: ["You do not need fifty pages. You need the right pages, done well:"],
        list: [
          "A clear home page that explains what you do in one sentence",
          "A services page that answers what, how and how much",
          "Real photos of your work, team or premises — not stock images",
          "An easy contact section with call, WhatsApp and a short form",
          "Fast loading on a phone, because most of your customers are on one",
        ],
      },
      {
        heading: "It pays for itself",
        paragraphs: [
          "A website is one of the few marketing investments that keeps returning value every single day. One extra customer per month is usually enough to cover the cost, and everything beyond that is profit — with no ongoing ad spend required.",
          "If your business is growing, the question is no longer whether you need a website. It is whether yours is good enough to earn the trust of the next customer who searches for you.",
        ],
      },
    ],
    takeaways: [
      "You own your website; social platforms own your reach",
      "First impressions are decided in seconds — invest in design",
      "Most visitors are on mobile, so mobile experience comes first",
      "One customer a month is usually enough to justify the cost",
    ],
  },
  {
    slug: "social-media-marketing-guide-for-local-businesses",
    title: "A Simple Social Media Marketing Guide for Local Businesses",
    category: "Social Media",
    excerpt:
      "No complicated tools or big budgets. A practical weekly routine that helps local businesses grow real followers who become real customers.",
    date: "September 24, 2026",
    readTime: "6 min read",
    image: learnSocial,
    alt: "A smartphone showing a social media feed on a clean white desk with orange and blue accents",
    intro:
      "Most local businesses either post randomly and hope for the best, or post nothing at all. Both waste the biggest free marketing channel they have. The good news: consistent, simple content beats occasional viral attempts every time — and it does not need an agency-sized budget to start.",
    sections: [
      {
        heading: "Pick one platform and do it well",
        paragraphs: [
          "Trying to be everywhere is the fastest way to end up nowhere. For most local businesses in India, Instagram Reels are where the attention is — short videos of your work, your process, your before-and-afters and your team.",
          "Master one platform for six months. Cross-post the same reel to WhatsApp status and Facebook later if you like, but let one platform be your home.",
        ],
      },
      {
        heading: "The weekly routine that works",
        paragraphs: [
          "Consistency matters more than production quality. A simple repeatable week looks like this:",
        ],
        list: [
          "Three reels a week: one showing your work, one showing your process, one answering a customer question",
          "Two story posts a day: behind the scenes, polls, or quick updates",
          "One carousel or photo post a week explaining a service in simple words",
          "Fifteen minutes a day replying to every comment and DM — this is where trust is built",
        ],
      },
      {
        heading: "Show, do not tell",
        paragraphs: [
          "\u201cBest quality service in town\u201d convinces nobody. A fifteen-second video of the actual work being done, the actual product being packed, or the actual customer reaction convinces everybody.",
          "Film everything you do. One hour of shooting a week gives you a month of content. Keep the camera rolling during your normal workday — the most watched content is usually the least scripted.",
        ],
      },
      {
        heading: "Turn followers into customers",
        paragraphs: [
          "Followers are not the goal; enquiries are. End every reel with a clear next step: \u201cDM us the word QUOTE\u201d, \u201cTap the link to see our full work\u201d, or \u201cWhatsApp us for today\u2019s availability\u201d.",
          "Reply to enquiries within minutes, not hours. Local business wins are almost always speed wins — the first business to reply usually gets the order.",
        ],
      },
    ],
    takeaways: [
      "One platform done consistently beats five done randomly",
      "Reels of real work outperform polished ads for local businesses",
      "Batch-shoot weekly; post daily from your archive",
      "Always give one clear next step — DM, call or WhatsApp",
    ],
  },
  {
    slug: "how-to-run-your-first-ad-campaign",
    title: "How to Run Your First Ad Campaign Without Wasting Money",
    category: "Advertising",
    excerpt:
      "Running ads is easy; running ads that make money takes a system. Learn the mistakes that burn budgets and the setup that turns clicks into customers.",
    date: "September 12, 2026",
    readTime: "7 min read",
    image: learnAds,
    alt: "A monitor showing an advertising performance dashboard with rising conversion charts",
    intro:
      "The first week of advertising decides whether a business keeps investing or gives up saying \u201cads don\u2019t work for us\u201d. Ads almost always work — it is the setup that fails. This is the exact checklist we run before spending a single rupee on a new campaign.",
    sections: [
      {
        heading: "Fix the destination before buying traffic",
        paragraphs: [
          "Sending paid traffic to a slow page, a broken link, or a profile with no clear offer is the most common way budgets disappear. Before a rupee is spent, the destination must be ready: fast, mobile-friendly, and with one obvious action — call, WhatsApp or fill a form.",
          "If you have no website yet, run traffic to WhatsApp with a pre-filled message. It converts better than most landing pages for local services.",
        ],
      },
      {
        heading: "Start narrow, then widen",
        paragraphs: [
          "Beginners often target \u201ceveryone in India\u201d. The algorithm then spends your budget finding the cheapest clicks — not the customers most likely to buy. Start with a narrow audience: your city or a 15 km radius, ages that match your typical customer, and interests that match your service.",
        ],
        list: [
          "Begin with ₹300–₹500 per day, not ₹5,000",
          "Run 2–3 different creatives against each other, not one",
          "Give every campaign at least 4–5 days before judging it",
          "Judge on enquiries and calls, not on likes or clicks",
        ],
      },
      {
        heading: "Creative beats targeting",
        paragraphs: [
          "The algorithm decides who sees your ad; your creative decides whether they stop scrolling. The first two seconds matter most: a bold claim, a striking visual or a question your customer already has in mind.",
          "Video of your real work — a transformation, a demo, a customer reaction — outperforms designed posters for most local businesses. Keep text on the image short and make the offer unmistakably clear.",
        ],
      },
      {
        heading: "Track the numbers that matter",
        paragraphs: [
          "Ignore vanity metrics. Only four numbers decide whether a campaign is working: cost per enquiry, enquiry-to-customer rate, average order value, and repeat purchases. If one new customer spends more than the cost of bringing them in, scaling is simple maths.",
          "Review weekly, kill the weaker creatives, and put the budget behind the winner. Small, frequent corrections beat one big monthly decision.",
        ],
      },
    ],
    takeaways: [
      "Prepare the destination (site or WhatsApp) before spending",
      "Start with a small daily budget and a narrow audience",
      "Test multiple creatives; judge on enquiries, not clicks",
      "Scale only what is already profitable",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

const MARATHI_CONTENT = [
  {
    title: "२०२६ मध्ये प्रत्येक वाढणाऱ्या व्यवसायाला वेबसाइट का आवश्यक आहे?",
    category: "वेबसाइट निर्मिती",
    excerpt:
      "ग्राहक कॉल करण्यापूर्वी ऑनलाइन शोध घेतात. स्वतःची योग्य वेबसाइट ही अजूनही व्यवसायाची सर्वात महत्त्वाची संपत्ती का आहे ते जाणून घ्या.",
    date: "२ ऑक्टोबर २०२६",
    readTime: "५ मिनिटांचे वाचन",
    alt: "उजळ टेबलावरील लॅपटॉपवर दिसणारी व्यावसायिक वेबसाइट",
    intro:
      "तुम्हाला कॉल करण्यापूर्वी, दुकानाला भेट देण्यापूर्वी किंवा व्हॉट्सॲपवर संदेश पाठवण्यापूर्वी ग्राहक बहुतेकदा ऑनलाइन शोध घेतात. काही सेकंदांत दिसणारी माहिती ठरवते की ते तुमच्यावर विश्वास ठेवतील की स्पर्धकाकडे जातील. वाढणाऱ्या व्यवसायासाठी वेबसाइट ही आता चैनीची गोष्ट नाही; ती व्यवसायाचे ऑनलाइन प्रवेशद्वार आहे.",
    sections: [
      {
        heading: "तुम्ही काम करत नसतानाही वेबसाइट काम करते",
        paragraphs: [
          "सोशल मीडिया पाने ही भाड्याच्या जागेसारखी आहेत. नियम बदलतात, पोहोच कमी होते आणि तुम्ही टाकलेली पोस्ट फॉलोअर्सपर्यंत पोहोचेलच असे नाही. वेबसाइट ही तुमच्या पूर्ण मालकीची ऑनलाइन जागा आहे. तुमचा पत्ता, डिझाइन आणि कथा तुमच्या इच्छेनुसार मांडता येतात.",
          "ती चोवीस तास कार्यरत असते. ग्राहक रात्री ११ वाजताही सेवा पाहू शकतो, पर्यायांची तुलना करू शकतो आणि संपर्काची माहिती घेऊ शकतो. दुसऱ्या दिवशी तो आधीच निर्णय घेऊन तुमच्याकडे येऊ शकतो. एखादा कर्मचारी तुमच्यासाठी अशी अखंड सेवा देऊ शकत नाही.",
        ],
      },
      {
        heading: "काही सेकंदांत विश्वास निर्माण होतो",
        paragraphs: [
          "व्यवसायाची वेबसाइट नसल्यास किंवा ती खूप जुनी दिसल्यास ग्राहकांना व्यवसायही मागे पडल्यासारखा वाटू शकतो. स्वच्छ, वेगवान आणि आधुनिक वेबसाइट व्यवसाय संघटित, व्यावसायिक आणि विश्वासार्ह असल्याचा संदेश देते.",
          "चांगली छायाचित्रे, सेवांची स्पष्ट माहिती, कामाची प्रत्यक्ष उदाहरणे आणि संपर्काचा सहज दिसणारा पर्याय या छोट्या गोष्टी एकत्रितपणे कोणत्याही जाहिरातीपेक्षा अधिक विश्वास निर्माण करतात.",
        ],
      },
      {
        heading: "चांगल्या व्यावसायिक वेबसाइटमध्ये काय असावे?",
        paragraphs: [
          "पन्नास पाने आवश्यक नाहीत. योग्य माहिती असलेली मोजकी, चांगली पाने पुरेशी आहेत:",
        ],
        list: [
          "तुम्ही काय करता हे एका वाक्यात सांगणारे स्पष्ट मुख्यपृष्ठ",
          "काय, कसे आणि किती यांची उत्तरे देणारे सेवा पान",
          "तुमचे काम, टीम किंवा कार्यालयाची खरी छायाचित्रे",
          "कॉल, व्हॉट्सॲप आणि छोटा अर्ज असलेला सोपा संपर्क विभाग",
          "मोबाइलवर वेगाने उघडणारी वेबसाइट; कारण बहुतेक ग्राहक मोबाइल वापरतात",
        ],
      },
      {
        heading: "वेबसाइट स्वतःचा खर्च भरून काढते",
        paragraphs: [
          "वेबसाइट ही अशा मोजक्या मार्केटिंग गुंतवणुकींपैकी एक आहे जिचा फायदा दररोज मिळत राहतो. महिन्याला एक अतिरिक्त ग्राहकही अनेकदा खर्च भरून काढण्यासाठी पुरेसा ठरतो. त्यापुढील कमाई हा फायदा असतो आणि सतत जाहिरात खर्च करण्याची गरज नसते.",
          "व्यवसाय वाढत असेल तर वेबसाइट हवी की नको हा प्रश्न उरत नाही. ऑनलाइन शोधणाऱ्या पुढील ग्राहकाचा विश्वास जिंकण्यासाठी तुमची वेबसाइट पुरेशी चांगली आहे का, हा प्रश्न महत्त्वाचा आहे.",
        ],
      },
    ],
    takeaways: [
      "वेबसाइट तुमच्या मालकीची असते; सोशल मीडियावरील पोहोच त्या मंचाच्या नियंत्रणात असते",
      "पहिली छाप काही सेकंदांत ठरते; डिझाइनमध्ये गुंतवणूक करा",
      "बहुतेक ग्राहक मोबाइलवर असतात; मोबाइल अनुभवाला प्राधान्य द्या",
      "महिन्याला एक अतिरिक्त ग्राहकही अनेकदा वेबसाइटचा खर्च भरून काढू शकतो",
    ],
  },
  {
    title: "स्थानिक व्यवसायांसाठी सोपे सोशल मीडिया मार्केटिंग मार्गदर्शन",
    category: "सोशल मीडिया",
    excerpt:
      "गुंतागुंतीची साधने किंवा मोठे बजेट नको. प्रत्यक्ष ग्राहक बनणारे फॉलोअर्स वाढवण्यासाठी उपयोगी आठवड्याचे नियोजन.",
    date: "२४ सप्टेंबर २०२६",
    readTime: "६ मिनिटांचे वाचन",
    alt: "नारंगी आणि निळ्या वस्तूंसह स्वच्छ टेबलावरील फोनवर दिसणारे सोशल मीडिया पान",
    intro:
      "बहुतेक स्थानिक व्यवसाय अनियमित पोस्ट करतात किंवा काहीच पोस्ट करत नाहीत. दोन्ही प्रकारांत विनामूल्य मार्केटिंगच्या मोठ्या संधीचा उपयोग होत नाही. चांगली गोष्ट म्हणजे नियमित आणि साधा कंटेंट हा अधूनमधून व्हायरल होण्याच्या प्रयत्नांपेक्षा अधिक प्रभावी ठरतो. सुरुवातीला मोठे बजेटही आवश्यक नसते.",
    sections: [
      {
        heading: "एक मंच निवडा आणि त्यावर चांगले काम करा",
        paragraphs: [
          "सर्वत्र उपस्थित राहण्याचा प्रयत्न केल्याने अनेकदा कुठेही चांगले काम होत नाही. भारतातील बहुतेक स्थानिक व्यवसायांसाठी इन्स्टाग्राम रील्स हे लक्ष वेधून घेण्याचे चांगले माध्यम आहे. तुमचे काम, कामाची पद्धत, आधी-नंतरचे बदल आणि टीम यांचे छोटे व्हिडिओ दाखवा.",
          "सहा महिने एका मंचावर सातत्याने काम करा. नंतर तेच रील्स व्हॉट्सॲप स्टेटस आणि फेसबुकवरही शेअर करू शकता. मात्र एक मंच तुमचा प्रमुख आधार ठेवा.",
        ],
      },
      {
        heading: "उपयोगी आठवड्याचे नियोजन",
        paragraphs: [
          "कंटेंटच्या तांत्रिक गुणवत्तेपेक्षा सातत्य महत्त्वाचे आहे. सोपे साप्ताहिक नियोजन असे असू शकते:",
        ],
        list: [
          "आठवड्यात तीन रील्स: काम दाखवणारी, कामाची प्रक्रिया दाखवणारी आणि ग्राहकाच्या प्रश्नाचे उत्तर देणारी",
          "दररोज दोन स्टोरीज: पडद्यामागील क्षण, मतदान किंवा छोट्या बातम्या",
          "आठवड्यात एक चित्रमालिका किंवा फोटो पोस्ट: सेवा सोप्या शब्दांत समजावणारी",
          "दररोज पंधरा मिनिटे सर्व प्रतिक्रिया आणि खाजगी संदेशांना उत्तर देण्यासाठी; यातून विश्वास निर्माण होतो",
        ],
      },
      {
        heading: "फक्त सांगू नका, दाखवा",
        paragraphs: [
          "‘शहरातील सर्वोत्तम सेवा’ असे म्हणणे पुरेसे नसते. प्रत्यक्ष काम, उत्पादनाचे पॅकिंग किंवा ग्राहकाची प्रतिक्रिया दाखवणारा पंधरा सेकंदांचा व्हिडिओ अधिक विश्वासार्ह ठरतो.",
          "तुमच्या कामाचे चित्रीकरण करा. आठवड्यातील एक तासाचे चित्रीकरण महिनाभराचा कंटेंट देऊ शकते. नेहमीच्या कामातील नैसर्गिक क्षण टिपा; कमी नियोजित असलेला कंटेंटही अनेकदा जास्त पाहिला जातो.",
        ],
      },
      {
        heading: "फॉलोअर्सचे ग्राहकांत रूपांतर करा",
        paragraphs: [
          "फक्त फॉलोअर्स वाढवणे हे उद्दिष्ट नाही; ग्राहकांची चौकशी मिळणे महत्त्वाचे आहे. प्रत्येक रीलच्या शेवटी स्पष्ट पुढची कृती द्या: ‘दर जाणून घेण्यासाठी संदेश पाठवा’, ‘आमचे काम पाहण्यासाठी लिंक उघडा’ किंवा ‘आजची उपलब्धता जाणून घेण्यासाठी व्हॉट्सॲप करा’.",
          "चौकशीला तासांनंतर नव्हे, काही मिनिटांत उत्तर द्या. स्थानिक व्यवसायांत वेग महत्त्वाचा असतो. आधी उत्तर देणाऱ्या व्यवसायाला अनेकदा ऑर्डर मिळते.",
        ],
      },
    ],
    takeaways: [
      "पाच मंचांवर अनियमित काम करण्यापेक्षा एका मंचावर सातत्य राखणे चांगले",
      "स्थानिक व्यवसायांसाठी प्रत्यक्ष कामाचे रील्स अनेकदा चमकदार जाहिरातींपेक्षा प्रभावी ठरतात",
      "आठवड्यात एकदा चित्रीकरण करा आणि साठवलेल्या कंटेंटमधून दररोज पोस्ट करा",
      "खाजगी संदेश, कॉल किंवा व्हॉट्सॲप यापैकी एक स्पष्ट पुढची कृती सांगा",
    ],
  },
  {
    title: "पैसे वाया न घालवता पहिली जाहिरात मोहीम कशी चालवावी?",
    category: "जाहिरात",
    excerpt:
      "जाहिरात चालवणे सोपे आहे; पण कमाई देणाऱ्या जाहिरातींसाठी योग्य पद्धत आवश्यक आहे. बजेट वाया घालवणाऱ्या चुका आणि क्लिकचे ग्राहकांत रूपांतर करणारे नियोजन जाणून घ्या.",
    date: "१२ सप्टेंबर २०२६",
    readTime: "७ मिनिटांचे वाचन",
    alt: "जाहिरातींचे परिणाम आणि वाढते ग्राहक रूपांतरण दाखवणारी संगणक स्क्रीन",
    intro:
      "जाहिरातींच्या पहिल्या आठवड्यातच व्यवसाय पुढे गुंतवणूक करेल की ‘जाहिराती आमच्यासाठी काम करत नाहीत’ म्हणत थांबेल हे ठरते. अनेकदा अडचण जाहिरातीत नसते, तर तिच्या तयारीत असते. नवीन मोहिमेवर एक रुपयाही खर्च करण्यापूर्वी आम्ही ही तपासणी करतो.",
    sections: [
      {
        heading: "जाहिरातींवर खर्च करण्यापूर्वी ग्राहक पोहोचणार ते पान तयार करा",
        paragraphs: [
          "ग्राहकांना धीम्या पानावर, बंद लिंकवर किंवा स्पष्ट ऑफर नसलेल्या प्रोफाइलवर पाठवल्यामुळे बजेट वाया जाते. खर्च करण्यापूर्वी संबंधित पान वेगवान, मोबाइलवर सोयीस्कर आणि कॉल, व्हॉट्सॲप किंवा अर्ज यापैकी एक स्पष्ट कृती असलेले असावे.",
          "वेबसाइट नसल्यास आधीच तयार संदेशासह ग्राहकांना व्हॉट्सॲपवर आणा. स्थानिक सेवांसाठी हे अनेक जाहिरात पानांपेक्षा अधिक उपयोगी ठरू शकते.",
        ],
      },
      {
        heading: "लहान प्रेक्षक गटापासून सुरुवात करा",
        paragraphs: [
          "नवखे जाहिरातदार अनेकदा संपूर्ण भारताला लक्ष्य करतात. त्यामुळे यंत्रणा खरेदी करणाऱ्यांऐवजी स्वस्त क्लिक शोधण्यात बजेट खर्च करते. तुमचे शहर किंवा १५ किमी परिसर, ग्राहकांचे वयोगट आणि सेवेशी संबंधित आवडी यांपासून सुरुवात करा.",
        ],
        list: [
          "दररोज ₹३००–₹५०० पासून सुरुवात करा; ₹५,००० पासून नव्हे",
          "एकच डिझाइन न वापरता दोन ते तीन वेगवेगळ्या जाहिरातींची चाचणी करा",
          "निकाल ठरवण्यापूर्वी प्रत्येक मोहिमेला किमान चार ते पाच दिवस द्या",
          "लाईक्स किंवा क्लिकऐवजी चौकशी आणि कॉलच्या आधारे परिणाम तपासा",
        ],
      },
      {
        heading: "लक्ष्यीकरणापेक्षा सर्जनशील मांडणी महत्त्वाची",
        paragraphs: [
          "जाहिरात कोण पाहील हे यंत्रणा ठरवते; पण ग्राहक थांबून पाहील का हे जाहिरातीची मांडणी ठरवते. पहिल्या दोन सेकंदांत प्रभावी विधान, लक्षवेधी दृश्य किंवा ग्राहकाच्या मनातील प्रश्न असावा.",
          "प्रत्यक्ष कामातील बदल, उत्पादनाचे प्रात्यक्षिक किंवा ग्राहकाची प्रतिक्रिया दाखवणारा व्हिडिओ अनेक स्थानिक व्यवसायांसाठी पोस्टर्सपेक्षा प्रभावी ठरतो. चित्रावरील मजकूर छोटा आणि ऑफर स्पष्ट ठेवा.",
        ],
      },
      {
        heading: "महत्त्वाच्या आकड्यांचा मागोवा घ्या",
        paragraphs: [
          "फक्त दिखाऊ आकडे पाहू नका. प्रति चौकशी खर्च, चौकशीचे ग्राहकांत रूपांतर, सरासरी ऑर्डर मूल्य आणि पुन्हा खरेदी या चार गोष्टी महत्त्वाच्या आहेत. नवीन ग्राहकाकडून मिळणारी कमाई त्याला मिळवण्याच्या खर्चापेक्षा जास्त असेल तर विस्ताराचे गणित सोपे होते.",
          "दर आठवड्याला आढावा घ्या. कमी परिणाम देणाऱ्या जाहिराती थांबवा आणि यशस्वी जाहिरातींवर बजेट वाढवा. लहान, नियमित सुधारणा महिन्यातील एका मोठ्या निर्णयापेक्षा चांगल्या ठरतात.",
        ],
      },
    ],
    takeaways: [
      "खर्च करण्यापूर्वी वेबसाइट किंवा व्हॉट्सॲपची योग्य तयारी करा",
      "छोटे दैनंदिन बजेट आणि मर्यादित प्रेक्षक गटापासून सुरुवात करा",
      "वेगवेगळ्या जाहिरातींची चाचणी करा; क्लिकऐवजी चौकशीवर निकाल ठरवा",
      "नफा देणाऱ्या मोहिमांचाच विस्तार करा",
    ],
  },
];

export const POSTS_MR: Post[] = POSTS.map((post, index) => ({
  ...post,
  ...MARATHI_CONTENT[index],
}));
