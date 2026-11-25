export const siteConfig = {
  name: "College Today",
  tagline: "Your Dream College, Our Guidance!",
  description:
    "College Today is an education counselling consultancy helping students across India find suitable colleges and courses, with application assistance.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Contact details supplied by College Today. Hours are still a placeholder.
  phones: [
    { display: "72800 20073", href: "tel:+917280020073" },
    { display: "72800 20074", href: "tel:+917280020074" },
    { display: "72800 20075", href: "tel:+917280020075" },
    { display: "72800 20076", href: "tel:+917280020076" },
    { display: "72800 20077", href: "tel:+917280020077" },
  ],
  phone: "+91 72800 20073",
  phoneHref: "tel:+917280020073",
  whatsappNumber: "917280020073",
  email: "collegetodaypatna@gmail.com",
  address: "3rd Floor, Sudama Bhawan, Opp. AMS Park, Boring Road, Chauhara, Patna - 1",
  hours: "Mon - Sat, 9:30 AM - 7:00 PM",
} as const;

export const whatsappLink = (
  message = "Hi College Today, I'd like to know more about admission counselling.",
) => `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Colleges", href: "/colleges" },
  { label: "Courses", href: "/courses" },
  { label: "Admission Process", href: "/admission-process" },
  { label: "Contact Us", href: "/contact" },
] as const;

// Service facts only: no student counts, success rates or partner numbers.
export const stats = [
  { value: "All India", label: "Students nationwide" },
  { value: "1-on-1", label: "Personal counselling" },
  { value: "4 steps", label: "Clear admission process" },
  { value: "Free", label: "First counselling session" },
];

const u = (id: string, w: number, extra = "") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80${extra}`;

// Photography (Unsplash, free licence). Replace with your own shoots when available.
export const images = {
  heroMain: u("1495995424756-6a5a3f9e7543", 1000),
  heroSecondary: u("1682962232755-f1d051ddb638", 700),
  classroom: u("1571260899304-425eee4c7efc", 1200),
  campus: u("1635246550194-11af93a2763f", 1800),
  about: u("1682962232755-f1d051ddb638", 1200),
  counselling: u("1637589316488-6d4c41b335cd", 1000),
  library: u("1562774053-701939374585", 1800),
};
