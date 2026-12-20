export interface ServicePage {
  slug: string;
  path: string;
  metaTitle: string;
  description: string;
  h1: string;
  lead: string;
  intro: string[];
  serviceType: string;
  includes: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "meta-ads",
    path: "/services/meta-ads",
    metaTitle: "Meta Ads Management in Idukki & Kerala",
    description:
      "Meta Ads management for small businesses in Idukki and across Kerala. Facebook and Instagram campaigns with audience research, creative testing, budget control and simple reporting.",
    h1: "Meta Ads Management in Idukki and Kerala",
    lead: "Facebook and Instagram campaigns planned, tested and optimized for businesses that want real enquiries, not just likes.",
    serviceType: "Meta Ads management",
    intro: [
      "If you run a shop, resort, clinic, tuition centre or service business in Idukki or anywhere in Kerala, Meta Ads can put your offer in front of the right people at the right time. I set up, run and improve those campaigns for you.",
      "I work in both Malayalam and English. Ads are written the way your customers speak, and every campaign is tied to one clear goal: calls, WhatsApp messages, shop visits or leads.",
    ],
    includes: [
      {
        title: "Audience research",
        body: "We define who should see your ads: location, age, interests, and the people who already know your brand.",
      },
      {
        title: "Campaign setup",
        body: "Meta Business Suite, pixel and events, and a clean campaign structure so the data is easy to trust.",
      },
      {
        title: "Creative testing",
        body: "Several ad ideas, headlines and formats tested against each other. Winners get more budget.",
      },
      {
        title: "Retargeting",
        body: "Ads for people who visited your page, watched your video or started a chat but did not buy yet.",
      },
      {
        title: "Budget control",
        body: "Daily budgets with clear limits. We raise spend only when the numbers justify it.",
      },
      {
        title: "Simple reporting",
        body: "Plain-language updates on reach, leads and cost per result — no vanity metrics.",
      },
    ],
    faqs: [
      {
        q: "How much does Meta Ads management cost in Kerala?",
        a: "My fee depends on the scope of the work: one campaign, several locations, or ongoing management. After a short talk about your business, I share a clear plan, a timeline and the cost in plain words. The ad budget is separate and goes directly to Meta.",
      },
      {
        q: "How much ad budget do I need to start?",
        a: "A local business can start with a small daily test budget. I help you set a test amount that gives each campaign enough data to judge. We raise it once the ads prove they bring results.",
      },
      {
        q: "Do you write ads in Malayalam?",
        a: "Yes. I write ads in Malayalam, English or both, depending on your customers. For local businesses in Idukki and across Kerala, Malayalam ads often feel more natural and get more replies.",
      },
      {
        q: "How do I know the ads are working?",
        a: "Before we scale budget, we look at which ads bring real enquiries — calls, WhatsApp messages or form leads — and what each one costs. You get a simple report on reach, leads and cost per result.",
      },
    ],
  },
  {
    slug: "seo",
    path: "/services/seo",
    metaTitle: "SEO Services in Idukki & Kerala",
    description:
      "SEO services for businesses in Idukki and across Kerala: technical audits, keyword research, on-page fixes and local SEO that help customers find you on Google.",
    h1: "SEO Services in Idukki and Kerala",
    lead: "Help people nearby find your business on Google — with clean technical work, the right keywords and pages built to answer real questions.",
    serviceType: "Search engine optimization",
    intro: [
      "When someone in Idukki searches for a service you offer, the first few results get most of the calls. SEO is how you get into that list and stay there.",
      "I start with an audit of your site, then fix what holds it back and build pages around the searches your customers actually type — in English and Malayalam.",
    ],
    includes: [
      {
        title: "Technical audit",
        body: "Crawl checks, page speed, mobile layout, indexing and site structure — the base everything else stands on.",
      },
      {
        title: "Keyword research",
        body: "The words your customers use, how often they search, and what the pages that already rank have in common.",
      },
      {
        title: "On-page SEO",
        body: "Titles, headings, descriptions, internal links and content structured so both Google and readers understand each page.",
      },
      {
        title: "Local SEO",
        body: "Google Business Profile, local keywords and service-area pages that help you show up for nearby searches.",
      },
      {
        title: "Content planning",
        body: "A simple plan for pages and articles that answer real customer questions, instead of random blog posts.",
      },
      {
        title: "Search Console and reporting",
        body: "Indexing checks and plain reports on what changed, what improved and what we try next.",
      },
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "SEO usually takes three to six months to show clear movement, because Google needs time to crawl, index and trust a page. Paid ads can bring faster signals. I report on progress as it happens, so you are never waiting in the dark.",
      },
      {
        q: "Do you guarantee first-page ranking on Google?",
        a: "No honest SEO can guarantee a rank. What I can promise is careful work: a clear audit, the right keywords, technical fixes and honest reporting on what changed.",
      },
      {
        q: "Can you do SEO for a local business in Idukki?",
        a: "Yes. Local SEO is a big part of my work: Google Business Profile, local keywords, service areas and pages that answer what nearby customers ask.",
      },
      {
        q: "What do you need from me to start?",
        a: "Access to your website, and to Google Search Console or Analytics if you have them. Then a short talk about your business, your customers and your goals.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tag: string;
  intro: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "meta-ads-small-business-kerala",
    path: "/blog/meta-ads-small-business-kerala",
    title: "Meta Ads for small businesses in Idukki and Kerala: how to start",
    description:
      "A simple, practical guide to starting Facebook and Instagram ads for a small business in Kerala: goal, test budget, language, landing point and the numbers that matter.",
    date: "2026-12-20",
    readingTime: "5 min read",
    tag: "Meta Ads",
    intro:
      "Most small businesses in Idukki and across Kerala do not need a big ad budget. They need a clear goal, a small test, and someone to read the numbers honestly. Here is how I start Meta Ads for a local business.",
    sections: [
      {
        heading: "1. Pick one clear goal",
        paragraphs: [
          "Before you spend a rupee, decide what the ad should make happen. A shop might want WhatsApp messages. A homestay might want booking enquiries. A clinic might want phone calls.",
          "One campaign, one goal. When an ad tries to get likes, website visits and calls at the same time, it is hard to tell what worked. Meta also learns faster when you tell it exactly which action matters.",
        ],
      },
      {
        heading: "2. Start with a small test budget",
        paragraphs: [
          "Give each campaign enough budget to collect data before you judge it. A tiny amount spread over too many ad sets teaches you nothing, because Meta cannot show the ad enough times to find the right people.",
          "Run the test for a short, fixed period. Do not change the creative or budget every day. Let the numbers settle, then decide: keep, fix or stop.",
        ],
      },
      {
        heading: "3. Write ads the way your customers speak",
        paragraphs: [
          "For a local audience, Malayalam ads often feel more natural and get more replies. English works well for a wider or more urban audience. Both can work — the point is to match the customer, not your own preference.",
          "A good local ad answers three things quickly: what you offer, where you are, and how to reach you. Put the price or offer only when it helps.",
        ],
      },
      {
        heading: "4. Send people to one clear place",
        paragraphs: [
          "Pick one next step: a WhatsApp chat, a call button, a short form or a page on your website. Every extra step loses people.",
          "If you use a website, make sure the page opens fast on mobile and loads without any app. Most local traffic comes from phones.",
        ],
      },
      {
        heading: "5. Judge by cost per lead, not likes",
        paragraphs: [
          "Reach and likes are easy to get. The question is what each enquiry costs. Divide the amount spent by the number of real enquiries — calls, chats or form leads — and compare that with the value of a customer.",
          "When one ad brings cheaper, better enquiries, move more budget to it. When an ad gets attention but no enquiries, change the offer or the landing point before blaming the budget.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "You can run your first ads yourself with Meta Business Suite. Bring in a specialist when campaigns get messy, when the cost per lead keeps rising, or when you want someone to test creatives and report honestly.",
          "If that point has come, send me a message and tell me about your business.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-checklist-kerala",
    path: "/blog/local-seo-checklist-kerala",
    title: "Local SEO checklist for small businesses in Kerala",
    description:
      "Six practical steps to help a small business in Idukki or anywhere in Kerala show up on Google for nearby searches: Google Business Profile, NAP, local keywords, reviews and more.",
    date: "2026-12-20",
    readingTime: "5 min read",
    tag: "SEO",
    intro:
      "When a customer nearby searches for your service, Google shows a map, a few local listings and a few websites. This checklist covers the basics that push a small business into those results.",
    sections: [
      {
        heading: "1. Claim and complete your Google Business Profile",
        paragraphs: [
          "This is the first thing to do. Add your business name, category, address, phone number, hours and a short description. Upload real photos of your shop, team or work.",
          "Keep the profile active. Reply to questions and messages. A complete, updated profile is one of the strongest local ranking signals.",
        ],
      },
      {
        heading: "2. Keep your name, address and phone number the same everywhere",
        paragraphs: [
          "Your name, address and phone number should match on your website, Google Business Profile, Facebook, Instagram and any directory where you are listed.",
          "Do not use a different short name or an old phone number on one site. Mismatches confuse Google and make your listing harder to trust.",
        ],
      },
      {
        heading: "3. Target the words people really search",
        paragraphs: [
          "Think about what a customer types: the service plus the place, like a service in Idukki or a town name. Write one clear page for each main service, and mention the towns or areas you serve.",
          "Use the language your customers use. For local searches, Malayalam words and common English spellings both matter.",
        ],
      },
      {
        heading: "4. Build pages, not just one long page",
        paragraphs: [
          "A single page that talks about everything is hard to rank for anything specific. Separate pages for separate services — for example one page for Meta Ads and one for SEO — let Google understand which page answers which search.",
          "Each page needs a clear title, one main heading, useful text and a simple way to contact you.",
        ],
      },
      {
        heading: "5. Ask happy customers for honest reviews",
        paragraphs: [
          "Reviews build trust with people who are about to call, and Google uses them as a local signal. Ask real customers, after the work is done, without offering anything in return for a positive review.",
          "Never buy or write fake reviews. Google removes them, and one removed batch can hurt the whole profile. Reply to every review, good or bad, in a calm and helpful way.",
        ],
      },
      {
        heading: "6. Check speed and mobile",
        paragraphs: [
          "Most local searches happen on a phone. Open your site on mobile data and see how fast it loads. Large images and heavy scripts are the usual problems.",
          "Compress images, keep the design simple and test again. A slow site loses visitors before they ever read your offer.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
