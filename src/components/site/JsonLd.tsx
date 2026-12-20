import {
  EDUCATION,
  FAQS,
  PROCESS_STEPS,
  PROFILE,
  ROLES,
  SERVICES,
  SKILLS,
  SOCIALS,
} from "@/lib/portfolio";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

export default function JsonLd() {
  const url = `${SITE_URL}/`;
  const personId = `${url}#person`;
  const businessId = `${url}#business`;
  const portrait = `${SITE_URL}/joyas-portrait-cutout.png`;
  const sameAs = SOCIALS.filter((s) => s.href).map((s) => s.href);

  const address = {
    "@type": "PostalAddress",
    streetAddress: "Alpara",
    addressLocality: "Idukki",
    addressRegion: "Kerala",
    addressCountry: "IN",
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${url}#website` },
        mainEntity: { "@id": personId },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.name,
        url,
        image: {
          "@type": "ImageObject",
          url: portrait,
          width: 700,
          height: 1107,
        },
        jobTitle: "Digital Marketer & Meta Ads Specialist",
        description: `Joyas Jose is a digital marketer and Meta Ads specialist based in Alpara, Idukki, Kerala. He helps brands grow with Meta Ads, SEO, social media, and YouTube marketing, and has a background in Python and Django development.`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address,
        worksFor: { "@type": "Organization", name: ROLES[0].company },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: EDUCATION[0].school,
        },
        knowsAbout: SKILLS,
        knowsLanguage: ["English", "Malayalam"],
        sameAs,
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": businessId,
        name: "Joyas Jose — Digital Marketing",
        description:
          "Digital marketing services from Idukki, Kerala: Meta Ads management, SEO and content, social media management, YouTube marketing, and performance marketing.",
        url,
        image: portrait,
        founder: { "@id": personId },
        telephone: PROFILE.phone,
        email: PROFILE.email,
        address,
        areaServed: [
          { "@type": "City", name: "Idukki" },
          { "@type": "City", name: "Ernakulam" },
          { "@type": "City", name: "Thrissur" },
          { "@type": "AdministrativeArea", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        knowsLanguage: ["English", "Malayalam"],
        sameAs,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital marketing services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              serviceType: service.title,
              provider: { "@id": personId },
              areaServed: { "@type": "AdministrativeArea", name: "Kerala" },
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${url}#process`,
        name: "How Joyas Jose runs a digital marketing project",
        description:
          "The four-step process Joyas Jose follows on every marketing project: audit and research, strategy and creative, launch and test, measure and scale.",
        image: portrait,
        step: PROCESS_STEPS.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.body,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
