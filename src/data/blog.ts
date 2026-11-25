// SAMPLE ARTICLES. Written as general, practical guidance with no statistics,
// rankings, fees or dates. They are drafts for layout and tone and must be
// reviewed by the owner before they are treated as published content.

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  body: Block[];
}

export const posts: Post[] = [
  {
    slug: "how-to-choose-a-course-after-class-12",
    title: "How to choose a course after Class 12",
    excerpt: "A calm, step-by-step way to move from 'I don't know' to a shortlist you can discuss with your family.",
    category: "Choosing a course",
    readMinutes: 4,
    body: [
      { type: "p", text: "Choosing a course feels huge because it is. The good news is that you do not have to decide everything at once. Work through a few simple questions and your options will narrow down on their own." },
      { type: "h2", text: "1. Start with what you enjoy and do well" },
      { type: "p", text: "Look at the subjects you enjoy, the activities that make time pass quickly, and the things people ask you for help with. These are clues, not final answers." },
      { type: "h2", text: "2. Check what your stream allows" },
      { type: "p", text: "Some courses need particular subjects in Class 12. Others are open to every stream. Check the eligibility rules of the courses you like before you fall in love with them." },
      { type: "h2", text: "3. Look at the whole path, not only the first year" },
      { type: "ul", items: ["How long is the course and what does it cost in total?", "Does it need an entrance exam, and when do you need to start preparing?", "What can you do after it: jobs, further study, or both?"] },
      { type: "h2", text: "4. Talk to real people" },
      { type: "p", text: "Speak to students and professionals in the field, and to a counsellor. Ask what a normal day is like, not only what the job title is." },
      { type: "h2", text: "5. Keep a backup" },
      { type: "p", text: "Shortlist more than one course and more than one college. Admission processes have deadlines and competition, so a good backup plan reduces stress." },
    ],
  },
  {
    slug: "ug-pg-and-diploma-explained",
    title: "UG, PG and Diploma explained simply",
    excerpt: "What the three levels mean, who they suit, and how they connect to each other.",
    category: "Understanding the basics",
    readMinutes: 3,
    body: [
      { type: "p", text: "People often use UG, PG and Diploma without explaining them. Here is a plain-language guide." },
      { type: "h2", text: "UG (undergraduate)" },
      { type: "p", text: "UG programmes are bachelor's degrees, usually taken after Class 12. Examples include B.Tech, BBA, B.Com, B.Sc and BA." },
      { type: "h2", text: "PG (postgraduate)" },
      { type: "p", text: "PG programmes are master's degrees, taken after a bachelor's degree. Examples include MBA, M.Tech, M.Sc and MA. They help you specialise or change direction." },
      { type: "h2", text: "Diploma" },
      { type: "p", text: "Diplomas are shorter, skill-focused programmes. Depending on the course, they can be taken after Class 10 or Class 12. Some institutions allow diploma holders to join a degree course later; check this before you choose." },
      { type: "h2", text: "Which one is right for you?" },
      { type: "ul", items: ["Want a broad academic base: a degree (UG) may fit.", "Want to start working with practical skills sooner: a diploma may fit.", "Already have a degree and want to specialise: PG may fit."] },
      { type: "p", text: "There is no single best path. The right choice depends on your goals, budget and time." },
    ],
  },
  {
    slug: "admission-documents-checklist",
    title: "A simple documents checklist for admission",
    excerpt: "Keep these ready in one folder and application season becomes much less stressful.",
    category: "Applications",
    readMinutes: 3,
    body: [
      { type: "p", text: "Different colleges ask for different papers, but these are commonly requested. Always confirm the exact list with the institution." },
      { type: "h2", text: "Academic documents" },
      { type: "ul", items: ["Class 10 and Class 12 mark sheets and certificates", "Degree mark sheets, if applying for PG", "Entrance exam scorecard, if applicable", "Transfer or migration certificate"] },
      { type: "h2", text: "Identity and personal documents" },
      { type: "ul", items: ["Aadhaar card or another government ID", "Passport-size photographs", "Category or income certificate, if you are claiming a category or fee concession"] },
      { type: "h2", text: "Good habits" },
      { type: "ul", items: ["Scan every document clearly and name the files sensibly.", "Keep both original papers and photocopies safe.", "Check that your name and date of birth match across all documents.", "Do not share your documents with anyone who is not part of the official admission process."] },
    ],
  },
  {
    slug: "how-to-compare-colleges-honestly",
    title: "How to compare colleges honestly",
    excerpt: "Brochures and adverts are written to sell. Here is how to compare colleges using facts you can check.",
    category: "Choosing a college",
    readMinutes: 4,
    body: [
      { type: "p", text: "Comparing colleges is easier when you compare the same things for each one, using sources you can verify." },
      { type: "h2", text: "Make a simple table" },
      { type: "ul", items: ["Recognition of the institution and the course", "Total fees for the whole course, including hostel and other costs", "Admission route (entrance exam or merit)", "Location, travel and living costs", "Facilities that matter to your course: labs, library, training", "Outcomes: where past students went, with a source you can check"] },
      { type: "h2", text: "Be careful with big claims" },
      { type: "p", text: "Treat 'No. 1', 'best' and '100%' claims with caution unless a clear, official source is given. Rankings use different methods, and a number without a source tells you little." },
      { type: "h2", text: "Notice who is paying" },
      { type: "p", text: "Some listings and banners are paid advertisements. A trustworthy site labels them clearly and keeps them separate from ordinary listings." },
      { type: "h2", text: "Visit or ask for a call" },
      { type: "p", text: "If you can, visit the campus or speak to current students. Ask direct questions and note whether you get direct answers." },
    ],
  },
  {
    slug: "questions-to-ask-before-paying-fees",
    title: "Questions to ask before you pay any fees",
    excerpt: "Pay only when you are sure. These questions can save you money and stress.",
    category: "Fees and money",
    readMinutes: 3,
    body: [
      { type: "p", text: "Paying admission or seat fees is a big step. Ask these questions first and keep the answers in writing." },
      { type: "ul", items: ["What is the full fee for the entire course, year by year?", "What is included and what is extra (hostel, exams, uniform, books, transport)?", "What is the refund policy if I withdraw, and until what date?", "Will I get an official receipt in the college's name?", "Is the payment going to the institution's official account?", "Is the seat confirmed in writing after payment?"] },
      { type: "h2", text: "Warning signs" },
      { type: "ul", items: ["Pressure to pay immediately or lose the seat", "Requests to pay into a personal account", "No written receipt or fee schedule", "Guarantees of admission in exchange for payment"] },
      { type: "p", text: "No honest counsellor or college can guarantee admission or a particular outcome. If something feels wrong, pause and ask for it in writing." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
