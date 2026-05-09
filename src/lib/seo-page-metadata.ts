import type { Metadata } from "next";
import type { SeoKeywordPage } from "@/lib/seo-keyword-pages";

const baseUrl = "https://beatforge.cc";

export function buildSeoKeywordMetadata(page: SeoKeywordPage): Metadata {
  const url = `${baseUrl}/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Beat Forge AI",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export function buildSeoKeywordJsonLd(page: SeoKeywordPage) {
  const url = `${baseUrl}/${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: {
          "@type": "WebSite",
          name: "Beat Forge AI",
          url: baseUrl,
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Beat Forge AI",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url,
        description: page.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
