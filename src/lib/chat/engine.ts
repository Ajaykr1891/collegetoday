import { admissionGuides } from "@/data/admission";
import { cities, states } from "@/data/college-queries";
import { courses } from "@/data/courses";
import { exams } from "@/data/exams";
import { faqGroups } from "@/data/faqs";
import { siteConfig, whatsappLink } from "@/data/site";

// The free "Smart Guide". It is NOT an AI model: it matches words in the visitor's message to a fixed list of
// topics and answers only from facts already written on this website (FAQs, courses, exams, admission guides,
// the UGC-based college lists). It runs in the visitor's browser, costs nothing, and sends nothing anywhere.
// It never states fees, dates, rankings or guarantees, and it never invents a college.

export type Lang = "en" | "hi";

export interface ChatLink {
  label: string;
  href: string;
  /** Opens outside the site (WhatsApp) or starts a call. */
  external?: boolean;
}

export interface BotReply {
  text: string;
  links: ChatLink[];
  /** Short follow-up questions the visitor can tap. */
  suggestions: string[];
}

const STOP = new Set([
  "a", "an", "the", "is", "are", "do", "does", "i", "you", "your", "my", "me", "we", "to", "of", "in", "on", "for", "and", "or",
  "it", "this", "that", "what", "how", "can", "will", "be", "with", "about", "at", "by", "from", "so", "if", "not", "there", "any", "have",
]);

const HINGLISH = new Set([
  "kya", "kaise", "kaisa", "kaun", "kab", "kahan", "hai", "hain", "mujhe", "chahiye", "batao", "bataiye", "kitna", "kitni", "nahi",
  "aap", "hum", "mein", "karna", "karni", "wala", "wale", "ke", "ka", "ki", "baad", "liye", "sakta", "sakte", "karein", "karen",
]);

export const detectLang = (text: string): Lang =>
  /[ऀ-ॿ]/.test(text) || text.toLowerCase().split(/\W+/).some((w) => HINGLISH.has(w)) ? "hi" : "en";

const normalise = (text: string) =>
  ` ${text.toLowerCase().normalize("NFC").replace(/[^a-z0-9ऀ-ॿ]+/g, " ").trim()} `;

const tokensOf = (norm: string) => norm.trim().split(" ").filter(Boolean);

/** Short words must match a whole word ("be" must not match "because"); longer words may match inside a word. */
const has = (norm: string, word: string) => {
  const w = normalise(word).trim();
  return w.length <= 3 || /[ऀ-ॿ]/.test(w) ? norm.includes(` ${w} `) : norm.includes(w);
};
const count = (norm: string, words: string[]) => words.filter((w) => has(norm, w)).length;

const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

const contactLinks = (lang: Lang): ChatLink[] => [
  { label: t(lang, `Call ${siteConfig.phone}`, `कॉल करें ${siteConfig.phone}`), href: siteConfig.phoneHref, external: true },
  { label: t(lang, "WhatsApp a counsellor", "WhatsApp पर counsellor से बात करें"), href: whatsappLink(), external: true },
  { label: t(lang, "Send an enquiry", "Enquiry भेजें"), href: "/contact#enquiry" },
];

const START_SUGGESTIONS = (lang: Lang) => [
  t(lang, "How does admission work?", "Admission कैसे होता है?"),
  t(lang, "Which exam for engineering?", "Engineering के लिए कौन-सा exam?"),
  t(lang, "Colleges in Bihar", "Bihar के colleges"),
  t(lang, "Talk to a counsellor", "Counsellor से बात करनी है"),
];

export const welcome = (): BotReply => ({
  text: "Hello! I am the College Today guide. I can explain admission steps, courses and entrance exams, and point you to college lists. I am an automated guide, not a person. नमस्ते! आप हिंदी या Hinglish में भी पूछ सकते हैं।",
  links: [],
  suggestions: START_SUGGESTIONS("en"),
});

const reply = (text: string, links: ChatLink[] = [], suggestions: string[] = []): BotReply => ({ text, links, suggestions });

// --- Lookups ---------------------------------------------------------------------------------------------

const allFaqs = faqGroups.flatMap((g) => g.items);
const faqLike = (words: string[]) => allFaqs.find((f) => words.every((w) => f.question.toLowerCase().includes(w)));

const courseWords: Record<string, string[]> = {
  engineering: ["engineering", "engineer", "btech", "b tech", "be", "mtech", "it", "cse"],
  management: ["management", "mba", "bba", "business"],
  medical: ["medical", "mbbs", "doctor", "nursing", "pharmacy", "dental", "bds", "paramedical"],
  law: ["law", "llb", "lawyer", "advocate"],
  design: ["design", "fashion", "fine arts", "animation"],
  science: ["science", "bsc", "msc", "research", "physics", "chemistry"],
  commerce: ["commerce", "bcom", "mcom", "finance", "accounting"],
  "aviation-hospitality": ["aviation", "hotel", "hospitality", "pilot", "cabin crew", "hotel management"],
};

function findCourse(norm: string) {
  let best: { slug: string; score: number } | null = null;
  for (const c of courses) {
    const score = count(norm, courseWords[c.slug] ?? []) + (has(norm, c.name.split(/[ (&]/)[0]) ? 1 : 0);
    if (score > 0 && (!best || score > best.score)) best = { slug: c.slug, score };
  }
  return best ? courses.find((c) => c.slug === best.slug) : undefined;
}

function findExams(norm: string) {
  const asksPg = has(norm, "pg") || has(norm, "postgraduate") || has(norm, "post graduate");
  const asksUg = has(norm, "ug") || has(norm, "undergraduate");
  const hits = exams.filter((e) => has(norm, e.name.toLowerCase().replace(/[^a-z0-9 ]/g, " ").trim().split(" ")[0]));
  if (hits.length > 1 && asksPg !== asksUg) return hits.filter((e) => (asksPg ? e.level === "PG" : e.level === "UG"));
  return hits;
}

function findPlaces(norm: string) {
  const state = states.find((s) => has(norm, s.name) || has(norm, s.slug.replace(/-/g, " ")));
  const city = cities.find((c) => c.name.length >= 4 && norm.includes(normalise(c.name)));
  return { state, city };
}

function findLevel(norm: string): "ug" | "pg" | "diploma" | null {
  if (count(norm, ["diploma", "polytechnic", "iti", "10th", "class 10", "after 10", "दसवीं", "10वीं"]) > 0) return "diploma";
  if (count(norm, ["pg", "postgraduate", "post graduation", "masters", "master", "mba", "mtech", "after graduation", "graduation ke baad", "स्नातकोत्तर"]) > 0) return "pg";
  if (count(norm, ["ug", "undergraduate", "12th", "class 12", "inter", "intermediate", "bachelor", "after 12", "बारहवीं", "12वीं"]) > 0) return "ug";
  return null;
}

// --- Intents ---------------------------------------------------------------------------------------------

interface Ctx { norm: string; lang: Lang; raw: string }
interface Intent { id: string; words: string[]; run: (c: Ctx) => BotReply | null }

const intents: Intent[] = [
  {
    id: "greeting",
    words: ["hi", "hello", "hey", "namaste", "namaskar", "good morning", "good evening", "नमस्ते", "हेलो"],
    run: ({ lang }) => reply(t(lang, "Hello! What would you like to know? You can ask about admission steps, courses, entrance exams or colleges.", "नमस्ते! आप क्या जानना चाहते हैं? Admission, courses, entrance exams या colleges के बारे में पूछ सकते हैं।"), [], START_SUGGESTIONS(lang)),
  },
  {
    id: "thanks",
    words: ["thanks", "thank you", "thankyou", "shukriya", "dhanyavad", "bye", "धन्यवाद", "शुक्रिया"],
    run: ({ lang }) => reply(t(lang, "You are welcome! If you want personal help, a counsellor is happy to talk to you. The first session is free.", "आपका स्वागत है! अगर आपको personal मदद चाहिए तो counsellor आपसे बात करेंगे। पहला session free है।"), contactLinks(lang)),
  },
  {
    id: "guarantee",
    words: ["guarantee", "guaranteed", "gaurantee", "sure admission", "100%", "confirm admission", "pakka admission", "गारंटी"],
    run: ({ lang }) => reply(t(lang, "No one can honestly guarantee admission or a seat. We help you choose, prepare and apply, but the decision is always taken by the college or the exam authority.", "Admission या seat की गारंटी कोई ईमानदारी से नहीं दे सकता। हम आपको चुनने, तैयारी करने और apply करने में मदद करते हैं, पर फ़ैसला हमेशा college या exam authority का होता है।"), [{ label: t(lang, "Admission process", "Admission process"), href: "/admission-process" }, ...contactLinks(lang).slice(0, 1)]),
  },
  {
    id: "ranking",
    words: ["rank", "ranking", "best college", "top college", "top 10", "number 1", "no 1", "sabse acha", "sabse accha", "सबसे अच्छा", "बेस्ट"],
    run: ({ lang }) => reply(
      t(lang, `${faqLike(["rank"])?.answer ?? "We do not publish rankings."} These tools help you compare course, city, cost and recognition.`, "हम colleges की ranking नहीं बनाते। आपके लिए जो बातें मायने रखती हैं (course, शहर, खर्च, recognition) उन्हें compare करना बेहतर तरीका है।"),
      [{ label: "College Finder", href: "/college-finder" }, { label: t(lang, "Compare colleges", "Colleges compare करें"), href: "/compare" }],
    ),
  },
  {
    id: "fees",
    words: ["fee", "fees", "cost", "kharcha", "kharch", "budget", "kitna lagega", "paisa", "फीस", "खर्च"],
    run: ({ lang }) => reply(
      t(lang, `${faqLike(["much", "cost"])?.answer ?? "Fees vary by institution, course and year."} We do not list fees we cannot verify.`, "Fees हर college, course और साल के हिसाब से अलग होती है। जो fees हम verify नहीं कर सकते, वे हम नहीं बताते। College से पूरी fee का schedule माँगिए और नीचे का calculator इस्तेमाल करिए।"),
      [{ label: "Fees Calculator", href: "/tools/fees-calculator" }, { label: t(lang, "Scholarships", "Scholarships"), href: "/scholarships" }],
    ),
  },
  {
    id: "scholarship",
    words: ["scholarship", "scholarships", "chhatravriti", "छात्रवृत्ति", "स्कॉलरशिप"],
    run: ({ lang }) => reply(
      t(lang, `${faqLike(["scholarship"])?.answer ?? "No one can promise a scholarship."} See the page below for the kinds that exist.`, "Scholarship की गारंटी कोई नहीं दे सकता। कौन-कौन से तरह की scholarships होती हैं और official जगह कहाँ apply करना है, यह नीचे के page पर है।"),
      [{ label: "Scholarships", href: "/scholarships" }],
    ),
  },
  {
    id: "contact",
    words: ["counsellor", "counselor", "counselling", "counseling", "call", "phone", "number", "contact", "whatsapp", "office", "address", "talk", "baat", "sampark", "human", "person", "agent", "free session", "free counselling", "बात", "संपर्क", "काउंसलर"],
    run: ({ lang }) => reply(
      t(lang, `Our first counselling session is free. You can call ${siteConfig.phone} or message us on WhatsApp. Office: ${siteConfig.address}.`, `पहला counselling session free है। आप ${siteConfig.phone} पर कॉल कर सकते हैं या WhatsApp कर सकते हैं। Office: ${siteConfig.address}।`),
      contactLinks(lang),
    ),
  },
  {
    id: "genuine",
    words: ["genuine", "fake", "recognised", "recognized", "recognition", "approved", "ugc approved", "aicte approved", "asli", "nakli", "मान्यता"],
    run: ({ lang }) => {
      const f = faqLike(["genuine"]);
      return reply(t(lang, f?.answer ?? "Check recognition on the official website of the regulator.", `${f?.answer ?? ""} (Hindi: Recognition हमेशा UGC, AICTE, NMC या BCI जैसी authority की official website पर जाँचिए।)`.trim()), [{ label: t(lang, "Our FAQs", "FAQs"), href: "/faqs" }]);
    },
  },
  {
    id: "payment",
    words: ["booking amount", "seat booking", "pay", "payment", "agent", "advance", "token amount"],
    run: ({ lang }) => {
      const f = faqLike(["seat booking"]);
      return f ? reply(t(lang, f.answer, "Fees सिर्फ़ college के official channel से भरिए और official receipt लीजिए। किसी के personal account में पैसे मत भेजिए।"), [{ label: "FAQs", href: "/faqs" }]) : null;
    },
  },
  {
    id: "documents",
    words: ["document", "documents", "certificate", "kagaz", "dastavez", "दस्तावेज़", "डॉक्यूमेंट"],
    run: ({ lang }) => {
      const g = admissionGuides.find((x) => x.slug === "ug");
      return g ? reply(t(lang, `Usual documents for UG admission: ${g.documents.join("; ")}. Requirements differ by college, so check the official notice.`, `UG admission के आम documents: ${g.documents.join("; ")}। हर college की ज़रूरतें अलग हो सकती हैं, इसलिए official notice देखिए।`), [{ label: "UG admission", href: "/admission/ug" }, { label: "Documents checklist", href: "/blog/admission-documents-checklist" }]) : null;
    },
  },
  {
    id: "exam",
    words: ["exam", "entrance", "jee", "neet", "cuet", "clat", "cat", "gate", "test", "pariksha", "परीक्षा"],
    run: ({ norm, lang }) => {
      let hits = findExams(norm).slice(0, 2);
      // "Which exam for engineering?" names a field, not an exam: show that field's exams.
      if (hits.length === 0) {
        const field = findCourse(norm);
        if (field) hits = exams.filter((e) => e.courseSlugs.includes(field.slug)).slice(0, 3);
      }
      if (hits.length === 0) {
        return reply(t(lang, "Which entrance exam do you want to know about? I have information on JEE Main, NEET, CUET, CLAT, CAT and GATE.", "आप किस entrance exam के बारे में जानना चाहते हैं? मेरे पास JEE Main, NEET, CUET, CLAT, CAT और GATE की जानकारी है।"), [{ label: "All exams", href: "/exams" }, { label: "Exam calendar", href: "/exam-calendar" }], ["JEE Main", "NEET", "CUET", "CLAT"]);
      }
      return reply(
        hits.map((e) => `${e.name}: ${e.summary} Conducted by ${e.conductedBy}.`).join(" ") + t(lang, " Dates, eligibility and pattern change every year, so always read the official notification.", " Dates, eligibility और pattern हर साल बदलते हैं, इसलिए हमेशा official notification पढ़िए।"),
        [...hits.map((e) => ({ label: `${e.name} details`, href: `/exams/${e.slug}` })), { label: "Exam calendar", href: "/exam-calendar" }],
      );
    },
  },
  {
    id: "admission",
    words: ["admission", "apply", "application", "process", "steps", "kaise", "prakriya", "dakhila", "एडमिशन", "प्रवेश", "आवेदन"],
    run: ({ norm, lang }) => {
      const level = findLevel(norm);
      if (!level) {
        return reply(t(lang, "Admission steps depend on the level. Which one are you looking at?", "Admission के steps level पर निर्भर करते हैं। आप कौन-सा level देख रहे हैं?"), [{ label: "Admission process", href: "/admission-process" }], ["UG (after 12th)", "PG (after graduation)", "Diploma (after 10th)"]);
      }
      const g = admissionGuides.find((x) => x.slug === level);
      if (!g) return null;
      return reply(
        t(lang, `${g.title} (${g.who}). Steps: ${g.steps.map((s, i) => `${i + 1}. ${s.title}`).join(", ")}.`, `${g.title} (${g.who}). Steps: ${g.steps.map((s, i) => `${i + 1}. ${s.title}`).join(", ")}।`) + t(lang, " Rules and dates differ by college, so confirm them on the official notice.", " Rules और dates हर college में अलग होते हैं, इसलिए official notice से confirm कीजिए।"),
        [{ label: g.title, href: `/admission/${g.slug}` }, { label: "Admission process", href: "/admission-process" }],
      );
    },
  },
  {
    id: "course",
    words: ["course", "courses", "stream", "career", "kya karu", "engineering", "btech", "mba", "bba", "mbbs", "law", "llb", "design", "commerce", "science", "aviation", "hotel", "nursing", "pharmacy"],
    run: ({ norm, lang }) => {
      const c = findCourse(norm);
      if (!c) return reply(t(lang, "Which field interests you? We cover engineering, management, medical, law, design, science, commerce and aviation or hospitality.", "आपकी रुचि किस field में है? हमारे पास engineering, management, medical, law, design, science, commerce और aviation/hospitality की जानकारी है।"), [{ label: "Courses directory", href: "/courses" }, { label: "Career assessment", href: "/tools/career-assessment" }], ["Engineering", "Management", "Medical", "Law"]);
      return reply(
        `${c.name}: ${c.short} ` + t(lang, `Usual length: ${c.duration}. Eligibility: ${c.eligibility}. Confirm exact rules with each college.`, `आम अवधि: ${c.duration}। Eligibility: ${c.eligibility}। सही rules हर college से confirm कीजिए।`),
        [{ label: `${c.name}`, href: `/courses/${c.slug}` }, { label: t(lang, "Colleges for this course", "इस course के colleges"), href: `/colleges/course/${c.slug}` }],
      );
    },
  },
  {
    id: "colleges",
    words: ["college", "colleges", "university", "universities", "institute", "list", "find", "near", "shahar", "कॉलेज", "विश्वविद्यालय", "यूनिवर्सिटी"],
    run: ({ norm, lang }) => {
      const { state, city } = findPlaces(norm);
      if (norm.includes("private") || has(norm, "प्राइवेट")) {
        return reply(
          t(lang, "A full All India private college directory is being prepared. Today you can see the university listings we hold, and a counsellor can suggest private options for your budget and goals.", "सभी राज्यों की private colleges की directory अभी तैयार हो रही है। अभी आप हमारे पास मौजूद university listings देख सकते हैं, और counsellor आपके budget और goals के हिसाब से private options बता सकते हैं।"),
          [{ label: "Private colleges", href: "/colleges/private" }, { label: "All colleges", href: "/colleges" }, ...contactLinks(lang).slice(1, 2)],
        );
      }
      if (state || city) {
        const links: ChatLink[] = [];
        const parts: string[] = [];
        if (city) { links.push({ label: `Colleges in ${city.name}`, href: `/colleges/city/${city.slug}` }); parts.push(`${city.count} listing${city.count === 1 ? "" : "s"} in ${city.name}`); }
        if (state) { links.push({ label: `Colleges in ${state.name}`, href: `/colleges/state/${state.slug}` }); parts.push(`${state.count} listing${state.count === 1 ? "" : "s"} in ${state.name}`); }
        return reply(
          t(lang, `I found ${parts.join(" and ")}. These come from UGC's published lists and are not verified by College Today, so please confirm details with each institution.`, `मुझे ${parts.join(" और ")} मिले। ये UGC की published lists से हैं और College Today ने इन्हें verify नहीं किया है, इसलिए हर institution से details confirm कीजिए।`),
          links,
        );
      }
      return reply(
        t(lang, "Tell me a state or city, for example “colleges in Bihar”, and I will point you to the listings. You can also use the College Finder.", "कोई राज्य या शहर बताइए, जैसे “Bihar के colleges”, तो मैं listings का link दूँगा। आप College Finder भी इस्तेमाल कर सकते हैं।"),
        [{ label: "All colleges", href: "/colleges" }, { label: "College Finder", href: "/college-finder" }, { label: "Compare colleges", href: "/compare" }],
        ["Colleges in Bihar", "Colleges in Delhi", "Private colleges"],
      );
    },
  },
  {
    id: "tools",
    words: ["predict", "predictor", "eligible", "eligibility", "compare", "calculator", "quiz", "assessment", "mock test"],
    run: ({ norm, lang }) => {
      const links: ChatLink[] = [];
      if (has(norm, "compare")) links.push({ label: "Compare colleges", href: "/compare" });
      if (has(norm, "eligib")) links.push({ label: "Eligibility checker", href: "/tools/eligibility-checker" });
      if (has(norm, "predict")) links.push({ label: "College predictor", href: "/tools/college-predictor" });
      if (has(norm, "calculator")) links.push({ label: "Fees calculator", href: "/tools/fees-calculator" });
      if (has(norm, "assessment") || has(norm, "quiz")) links.push({ label: "Career assessment", href: "/tools/career-assessment" });
      if (has(norm, "mock")) links.push({ label: "Mock tests", href: "/mock-tests" });
      return reply(t(lang, "These free tools may help:", "ये free tools आपकी मदद कर सकते हैं:"), links.length ? links : [{ label: "Eligibility checker", href: "/tools/eligibility-checker" }, { label: "Career assessment", href: "/tools/career-assessment" }]);
    },
  },
  {
    id: "privacy",
    words: ["privacy", "my data", "personal data", "data safe", "consent", "गोपनीयता"],
    run: ({ lang }) => reply(t(lang, "This chat does not save or send what you type. For how we handle details you give us in forms, please read our Privacy Policy.", "यह chat आपके लिखे हुए को save या send नहीं करती। Forms में दी गई details हम कैसे संभालते हैं, यह Privacy Policy में पढ़िए।"), [{ label: "Privacy Policy", href: "/privacy-policy" }]),
  },
];

const SENSITIVE = /\b\d{10,}\b|aadhaar|aadhar|otp\b|password|passcode|cvv|card number|आधार|पासवर्ड/i;

function searchFaqs(norm: string): BotReply | null {
  const words = tokensOf(norm).filter((w) => w.length > 2 && !STOP.has(w));
  if (words.length === 0) return null;
  let best: { f: (typeof allFaqs)[number]; score: number } | null = null;
  for (const f of allFaqs) {
    const q = normalise(f.question);
    const score = words.filter((w) => q.includes(w)).length;
    if (score > 0 && (!best || score > best.score)) best = { f, score };
  }
  return best && best.score >= 2 ? reply(best.f.answer, [{ label: "More FAQs", href: "/faqs" }]) : null;
}

/** Answer one visitor message. Always returns something useful, never an invented fact. */
export function answer(raw: string): BotReply {
  const text = raw.trim().slice(0, 300);
  const lang = detectLang(text);
  const norm = normalise(text);

  if (SENSITIVE.test(text)) {
    return reply(
      t(lang, "Please do not type phone numbers, Aadhaar, OTPs, passwords or card details here. This chat is not the place for private details. If you want a counsellor to contact you, use the enquiry form, which asks for your consent first.", "कृपया यहाँ phone number, Aadhaar, OTP, password या card की details मत लिखिए। Private details के लिए यह chat सही जगह नहीं है। Counsellor से संपर्क चाहिए तो enquiry form इस्तेमाल कीजिए, उसमें पहले आपकी सहमति ली जाती है।"),
      [{ label: t(lang, "Enquiry form", "Enquiry form"), href: "/contact#enquiry" }],
    );
  }

  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    const score = count(norm, intent.words);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  const hit = best?.intent.run({ norm, lang, raw: text });
  if (hit) return hit;

  const faq = searchFaqs(norm);
  if (faq) return faq;

  return reply(
    t(lang, "I am not sure about that, and I do not want to guess. A counsellor can answer it properly. You can also try asking about admission steps, courses, entrance exams or colleges in a state.", "इसका सही जवाब मुझे पता नहीं है और मैं अंदाज़ा नहीं लगाना चाहता। Counsellor इसका ठीक से जवाब दे सकते हैं। आप admission steps, courses, entrance exams या किसी राज्य के colleges के बारे में भी पूछ सकते हैं।"),
    contactLinks(lang),
    START_SUGGESTIONS(lang).slice(0, 3),
  );
}
