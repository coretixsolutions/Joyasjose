import { BLOG_POSTS, SERVICE_PAGES } from "@/lib/content";
import {
  EDUCATION,
  FAQS,
  PROFILE,
  ROLES,
  SERVICES,
  SKILLS,
  SOCIALS,
} from "@/lib/portfolio";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Joyas Jose",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Quick facts",
    "",
    `- Name: ${PROFILE.name}`,
    "- Role: Digital Marketer and Meta Ads Specialist",
    `- Location: ${PROFILE.location}`,
    "- Service areas: Idukki, Ernakulam, Thrissur, and across Kerala; remote work available",
    "- Experience: 2+ years in digital marketing, with 4 roles across SEO, social media, and paid ads",
    "- Background: B.Sc. Computer Science; former Python / Django developer",
    `- Email: ${PROFILE.email}`,
    `- Phone: ${PROFILE.phone}`,
    ...SOCIALS.filter((s) => s.href).map(
      (s) => `- ${s.label}: ${s.href}`,
    ),
    "- Availability: Open to new projects",
    "",
    "## Services",
    "",
    ...SERVICES.flatMap((s) => [`- **${s.title}** — ${s.description}`, ""]),
    "## Skills",
    "",
    SKILLS.join(", "),
    "",
    "## Experience",
    "",
    ...ROLES.flatMap((r) => [
      `- **${r.role}**, ${r.company} (${r.period}, ${r.location}) — ${r.summary}`,
    ]),
    "",
    "## Education",
    "",
    ...EDUCATION.map((e) => `- ${e.degree}, ${e.school} (${e.period})`),
    "",
    "## FAQ",
    "",
    ...FAQS.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Page sections",
    "",
    `- [Home](${SITE_URL}/): Introduction, portrait, and headline`,
    `- [About](${SITE_URL}/#about): Bio, key numbers, and focus areas`,
    `- [Services](${SITE_URL}/#services): Meta Ads, SEO, social media, YouTube, and performance marketing`,
    `- [Process](${SITE_URL}/#process): The four-step workflow from audit to scale`,
    `- [Toolkit](${SITE_URL}/#toolkit): Skills by category`,
    `- [Experience](${SITE_URL}/#experience): Work history and education`,
    `- [Testimonials](${SITE_URL}/#testimonials): Client feedback`,
    `- [FAQ](${SITE_URL}/#faq): Common questions from clients`,
    `- [Contact](${SITE_URL}/#contact): Email, phone, social links, and message form`,
    "",
    "## Service pages",
    "",
    ...SERVICE_PAGES.flatMap((page) => [
      `- [${page.h1}](${SITE_URL}${page.path}) — ${page.description}`,
    ]),
    "",
    "## Guides",
    "",
    `- [Blog](${SITE_URL}/blog): Practical marketing notes for Kerala businesses`,
    ...BLOG_POSTS.map(
      (post) => `- [${post.title}](${SITE_URL}${post.path}) — ${post.description}`,
    ),
    "",
    "## Contact",
    "",
    `To start a project, email ${PROFILE.email} or call ${PROFILE.phone}.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
