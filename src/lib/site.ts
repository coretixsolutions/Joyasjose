// Set NEXT_PUBLIC_SITE_URL to your live domain before deploying (for example https://your-domain.com).
// The fallback keeps canonical, sitemap, robots and share links valid during local builds.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://joyasjose.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Joyas Jose";

export const SITE_TITLE = "Joyas Jose — Digital Marketer & Meta Ads Specialist";

export const SITE_DESCRIPTION =
  "Joyas Jose is a digital marketer and Meta Ads specialist in Idukki, Kerala. Meta Ads, SEO, social media, and YouTube marketing that drive measurable growth.";

export const SITE_KEYWORDS = [
  "Joyas Jose",
  "digital marketer Idukki",
  "Meta Ads specialist Kerala",
  "Facebook ads Kerala",
  "Instagram ads specialist",
  "SEO expert Idukki",
  "social media marketing Kerala",
  "YouTube marketing",
  "performance marketing",
  "digital marketing Idukki",
];
