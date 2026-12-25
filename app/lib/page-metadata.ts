import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.visageaiconsulting.com";

/** 1200 x 630, an approved app screen with sample data. */
export const SHARE_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Visage AI: Skin Advisor for iPhone, with a sample report of five readings",
};

/**
 * Title, address and language pair of a policy or support page.
 * Leave out `ja` for a page whose Japanese address still shows English text:
 * both addresses then name the English one as the original.
 */
export function supportPageMetadata(
  locale: string,
  path: string,
  copy: { en: { title: string; description: string }; ja?: { title: string; description: string } },
): Metadata {
  const ja = locale === "ja" ? copy.ja : undefined;
  const { title, description } = ja ?? copy.en;
  const en = `${SITE_URL}/en/${path}`;
  const url = ja ? `${SITE_URL}/ja/${path}` : en;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(copy.ja ? { languages: { en, ja: `${SITE_URL}/ja/${path}`, "x-default": en } } : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Visage AI: Skin Advisor",
      locale: ja ? "ja_JP" : "en_US",
      type: "website",
      images: [SHARE_IMAGE],
    },
  };
}
