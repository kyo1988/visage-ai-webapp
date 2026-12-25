/** What a guide says about itself to search engines. It repeats only what the page shows. */
export default function GuideJsonLd({
  language,
  url,
  hub,
  headline,
  description,
  image,
  faqs,
}: {
  language: "en" | "ja";
  url: string;
  hub: { name: string; url: string };
  headline: string;
  description: string;
  image?: string;
  faqs?: { question: string; answer: string }[];
}) {
  const site = new URL(url).origin;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description,
        inLanguage: language,
        mainEntityOfPage: url,
        ...(image ? { image } : {}),
        author: { "@type": "Person", name: "Kyoichiro Harada" },
        publisher: { "@type": "Organization", name: "Visage AI Consulting", url: site },
        about: { "@id": `${site}/app#software` },
      },
      ...(faqs?.length
        ? [{
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            inLanguage: language,
            mainEntity: faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Visage AI: Skin Advisor", item: `${site}/app` },
          { "@type": "ListItem", position: 2, name: hub.name, item: hub.url },
          { "@type": "ListItem", position: 3, name: headline, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
