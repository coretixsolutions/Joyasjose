export const PROFILE = {
  name: "Joyas Jose",
  role: "Digital Marketer · Meta Ads Specialist",
  email: "joyasjose2004@gmail.com",
  phone: "+91 9778322717",
  phoneHref: "tel:+919778322717",
  linkedin: "https://www.linkedin.com/in/joyas-jose-75a269277",
  linkedinLabel: "linkedin.com/in/joyas-jose-75a269277",
  location: "Alpara, Idukki, Kerala, India",
};

export interface Role {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
}

export const ROLES: Role[] = [
  {
    role: "Social Media Coordinator",
    company: "Blessing Today",
    period: "May 2026 – Present",
    location: "Ernakulam, Kerala",
    summary:
      "Plan and coordinate social media content, publishing, and community engagement to keep the brand consistent and visible.",
  },
  {
    role: "Junior Digital Marketing Executive",
    company: "TUS Global Technologies Private Limited",
    period: "Aug 2025 – May 2026",
    location: "Panickankudy, Kerala",
    summary:
      "Handled SEO, social media, and paid campaigns to boost brand presence and support business growth.",
  },
  {
    role: "SEO Specialist",
    company: "Insignia Inventive Solutions",
    period: "Jun 2025 – May 2026",
    location: "Thrissur, Kerala",
    summary:
      "Focused on search engine optimization: research, audits, and on-page improvements that help businesses rank and get found.",
  },
  {
    role: "Python / Django Developer",
    company: "Cyber Prism Software Solutions",
    period: "Jan 2025 – Apr 2025",
    location: "Muvattupuzha, Kerala",
    summary:
      "Started as an intern and built web application features with Python and Django — the technical foundation behind my data-first approach to marketing.",
  },
];

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. Computer Science",
    school: "Jai Bharath Arts and Science College",
    period: "2022 – April 2025",
  },
  {
    degree: "+2 Computer Science",
    school: "SGHSS Vazhathope",
    period: "Nov 2020 – Apr 2022",
  },
];

export interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Meta Ads Management",
    description:
      "Full-funnel Facebook and Instagram campaigns: audience research, creative testing, budget control, and ongoing optimization.",
    tags: ["Campaign setup", "A/B testing", "Retargeting"],
  },
  {
    title: "SEO & Content",
    description:
      "Technical checks, keyword research, and on-page improvements that help the right people find your business.",
    tags: ["Audits", "Keywords", "On-page SEO"],
  },
  {
    title: "Social Media Management",
    description:
      "Content planning, publishing, and community care that keep your brand consistent and visible.",
    tags: ["Content calendar", "Publishing", "Community"],
  },
  {
    title: "YouTube Marketing",
    description:
      "Channel optimization, video SEO, and promotion that turn views into attention and attention into action.",
    tags: ["Channel setup", "Video SEO", "Promotion"],
  },
  {
    title: "Performance Marketing",
    description:
      "Paid social campaigns built around clear goals and measured against outcomes, not vanity metrics.",
    tags: ["Paid social", "Funnels", "Reporting"],
  },
];

export interface ProcessStep {
  title: string;
  body: string;
  output: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Audit & Research",
    body: "I start by understanding your business, your audience, and your current funnel — where the numbers come from and where they leak.",
    output: "A clear picture of where you stand",
  },
  {
    title: "Strategy & Creative",
    body: "We agree on clear goals, a channel plan, and ad concepts built around your customer's real problems.",
    output: "A plan with goals, channels, and creative direction",
  },
  {
    title: "Launch & Test",
    body: "Campaigns go live in a clean structure. I test creatives, audiences, and offers against each other so decisions come from evidence.",
    output: "Live campaigns and a testing roadmap",
  },
  {
    title: "Measure & Scale",
    body: "I report on what matters, cut what does not work, and move budget to the winners.",
    output: "Simple reports and a scaling plan",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "What services do you offer?",
    a: "Meta Ads (Facebook and Instagram), SEO, social media management, YouTube marketing, and performance marketing. You can hire me for one channel or for the full plan, whatever your business needs now.",
  },
  {
    q: "Do you work with small local businesses in Idukki and across Kerala?",
    a: "Yes — that is most of who I work with. Shops, resorts, homestays, clinics, tuition centres, and IT firms across Idukki, Ernakulam, Thrissur, and nearby towns. I write ads in Malayalam, English, or both, so you reach the right people close by and far.",
  },
  {
    q: "How much ad budget do I need to start?",
    a: "It depends on your goal and your market. A local business can start with a small daily test budget, and we raise it once the ads prove they bring results. I help you set a test amount that gives each campaign enough data to judge.",
  },
  {
    q: "How soon can I see results?",
    a: "Paid ads usually give their first useful signals after a few weeks of testing. SEO and content take longer, often three to six months. I report on progress as it happens, so you are never waiting in the dark.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form or email me. We start with a short talk about your business and goals, then I share a clear plan, a timeline, and the cost — in plain words, no jargon.",
  },
];

export const SKILLS = [
  "Meta Ads",
  "Performance Marketing",
  "SEO",
  "Social Media Marketing",
  "Social Media Management",
  "YouTube Marketing",
  "Python / Django",
];
