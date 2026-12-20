import type { Metadata } from "next";
import ServiceLanding from "@/components/site/ServiceLanding";
import { getServicePage } from "@/lib/content";

const page = getServicePage("meta-ads")!;
const other = getServicePage("seo")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: page.path,
    title: page.metaTitle,
    description: page.description,
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.description,
  },
};

export default function MetaAdsPage() {
  return (
    <ServiceLanding
      page={page}
      other={{ href: other.path, title: other.h1, description: other.lead }}
    />
  );
}
