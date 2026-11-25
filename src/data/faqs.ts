import { faqs as generalFaqs } from "./content";
import type { Faq } from "@/types";

export interface FaqGroup {
  id: string;
  label: string;
  items: Faq[];
}

// Answers describe how College Today works and give general guidance. They
// never state fees, dates, rankings or guarantees.
export const faqGroups: FaqGroup[] = [
  { id: "general", label: "General", items: generalFaqs },
  {
    id: "admissions",
    label: "Admissions",
    items: [
      { question: "How do I know whether a college is genuine?", answer: "Check that the institution and the course are recognised by the relevant authority (for example UGC, AICTE, NMC or BCI, depending on the course) on that authority's official website. Be careful with colleges that only appear in advertisements." },
      { question: "Do I need an entrance exam for every course?", answer: "No. Some courses admit on entrance exam scores, others on Class 12 or degree marks, and some use both. Check the official admission notice of each institution." },
      { question: "What if I miss an application deadline?", answer: "Contact the institution straight away to ask about late windows or the next intake. A counsellor can also help you look for alternatives." },
      { question: "Can I apply to more than one college?", answer: "Yes. Most students apply to several colleges. Keep track of each deadline, fee and document requirement." },
    ],
  },
  {
    id: "data",
    label: "Colleges and data",
    items: [
      { question: "Where does your college information come from?", answer: "Our university listings are based on lists published by the UGC. They are labelled with their source and are not verified by College Today, so please confirm details with the institution." },
      { question: "Why are some pages marked DEMO or Sample?", answer: "Parts of this website are still being built. Anything fictional or illustrative is clearly labelled DEMO so it is never mistaken for real information." },
      { question: "Are sponsored listings shown differently?", answer: "Any paid promotion will be clearly labelled Sponsored or Advertisement and kept separate from ordinary listings." },
      { question: "Do you rank colleges?", answer: "No. We do not publish rankings. We help you compare facts that matter to you." },
    ],
  },
  {
    id: "fees",
    label: "Fees and scholarships",
    items: [
      { question: "How much do colleges cost?", answer: "Fees vary widely by institution, course and year. Ask each college for its full fee schedule, and use our fees calculator to add up the total cost." },
      { question: "Can you arrange a scholarship for me?", answer: "No one can promise a scholarship. We can point you to the types of scholarships that exist and where to apply officially." },
      { question: "Should I pay a seat booking amount through an agent?", answer: "Pay only through the institution's official channels and get an official receipt. Be wary of anyone asking for payment to a personal account." },
    ],
  },
];
