import type { Faq, Step, Testimonial } from "@/types";

export const admissionSteps: Step[] = [
  {
    title: "Free Counselling",
    description:
      "Share your marks, interests and budget in a one-on-one session with a counsellor.",
  },
  {
    title: "Shortlist Colleges",
    description:
      "Get a personalised list of colleges and courses that match your profile, budget and location.",
  },
  {
    title: "Apply & Document",
    description:
      "We assist with application forms, entrance guidance, documents and deadlines.",
  },
  {
    title: "Confirm Admission",
    description:
      "Complete the college's offer and fee formalities and prepare for campus life.",
  },
];

export const whyChoose = [
  {
    icon: "users",
    title: "Personal Guidance",
    description: "One-on-one counselling built around your marks, interests and goals.",
  },
  {
    icon: "building",
    title: "Wide Range of Options",
    description: "Compare courses and colleges across India instead of guessing.",
  },
  {
    icon: "shield",
    title: "Honest Information",
    description: "We tell you what to verify, including fees, seats and approvals, before you decide.",
  },
  {
    icon: "wallet",
    title: "Scholarship & Loan Pointers",
    description: "Guidance on where to look for scholarships and education loan options.",
  },
  {
    icon: "file",
    title: "Application Assistance",
    description: "Help with forms, documents and deadlines so nothing is missed.",
  },
  {
    icon: "headset",
    title: "Easy to Reach",
    description: "Talk to us by phone, WhatsApp or video call from anywhere in India.",
  },
] as const;

export const counsellingBenefits = [
  { icon: "compass", title: "Clarity on career direction", description: "Understand which streams and courses fit your strengths and interests." },
  { icon: "scale", title: "Side-by-side comparison", description: "Compare shortlisted colleges on course, location, fees and eligibility." },
  { icon: "calendar", title: "Never miss a deadline", description: "Keep track of entrance exams, application windows and counselling rounds." },
  { icon: "family", title: "Parents kept in the loop", description: "Clear, jargon-free explanations so the whole family can decide together." },
] as const;

// DEMO CONTENT: these are not real students. Replace with genuine,
// consented testimonials before launch.
export const testimonials: Testimonial[] = [
  {
    name: "Student A",
    course: "B.Tech aspirant",
    college: "Demo testimonial",
    quote:
      "I was confused between a few options. A counsellor compared courses and locations with me, which made my decision much easier.",
  },
  {
    name: "Student B",
    course: "MBA aspirant",
    college: "Demo testimonial",
    quote:
      "From documents to deadlines, the guidance was clear at every step. It saved me a lot of stress and guesswork.",
  },
  {
    name: "Parent C",
    course: "Parent of a medical aspirant",
    college: "Demo testimonial",
    quote:
      "Counselling rounds can be overwhelming for a family. Having each step explained clearly really helped us.",
  },
];

export const faqs: Faq[] = [
  {
    question: "Is the first counselling session free?",
    answer:
      "Yes. Your first session, where we understand your goals and suggest suitable options, is free with no obligation.",
  },
  {
    question: "Which colleges and courses can you help with?",
    answer:
      "We help students explore engineering, management, medical, law, design, science, commerce and more across India. We recommend you always verify a college's approvals (UGC / AICTE / NMC / BCI as applicable) on official websites before applying.",
  },
  {
    question: "Do you guarantee admission?",
    answer:
      "No counsellor can ethically guarantee a seat. What we offer is honest guidance, a realistic shortlist, and help with applications and deadlines.",
  },
  {
    question: "Can you help with scholarships and education loans?",
    answer:
      "We can point you to scholarship schemes and education loan options that may suit your situation. Eligibility and approval are decided by the scholarship provider or bank.",
  },
  {
    question: "When should I start the admission process?",
    answer:
      "Ideally several months before the academic session begins. If deadlines are close, talk to us and we'll look at the options still available.",
  },
  {
    question: "Do you support students outside my city?",
    answer:
      "Yes. Counselling is available by phone, WhatsApp and video call, so students anywhere in India can reach us.",
  },
];

export const values = [
  { title: "Student First", description: "Recommendations are made with the student's future in mind." },
  { title: "Integrity", description: "Honest information about options, risks and what to verify." },
  { title: "Accessibility", description: "Clear guidance for every family, in every city." },
];
