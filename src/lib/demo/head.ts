import i18n from "@/lib/i18n";

export function pageHead(page: string) {
  const title = i18n.t(`seo.${page}.title`);
  const description = i18n.t(`seo.${page}.description`);
  return {
    meta: [
      { title: `${title} | EvidenceX` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | EvidenceX` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
