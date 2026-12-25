import type { MetadataRoute } from 'next';
import { b2cSearchPages } from '@/content/b2c-search-pages';

// B2C-focused sitemap (2026-11-18): B2B pages are temporarily suspended
// (see middleware.ts), so only consumer-facing pages are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.visageaiconsulting.com';
  const paths = [
    '/app',
    '/ja/privacy', '/en/privacy',
    '/ja/terms', '/en/terms',
    // The Japanese addresses of these two show the English page and name it as the original.
    '/en/dsr', '/en/contact',
    '/learn', ...b2cSearchPages.map((p) => `/learn/${p.slug}`),
    '/ja/learn',
    '/ja/learn/skincare-routine-review',
    '/ja/learn/do-i-need-another-skincare-product',
    '/ja/learn/skincare-before-buying-checklist'
  ];
  const enToJa: Record<string, string> = {
    '/en/privacy': '/ja/privacy',
    '/en/terms': '/ja/terms',
    '/learn': '/ja/learn',
    '/learn/is-my-skincare-routine-enough': '/ja/learn/skincare-routine-review',
    '/learn/do-i-need-another-skincare-product': '/ja/learn/do-i-need-another-skincare-product',
    '/learn/skincare-checklist-before-buying': '/ja/learn/skincare-before-buying-checklist',
  };
  function alternates(path: string) {
    const pair = Object.entries(enToJa).find(([en, ja]) => path === en || path === ja);
    return pair ? { alternates: { languages: {
      en: base + pair[0], ja: base + pair[1], 'x-default': base + pair[0],
    } } } : {};
  }
  return paths.map((p) => ({
    url: base + p,
    ...alternates(p),
    changeFrequency: 'weekly' as const,
    priority: p === '/app' ? 0.9 : 0.7,
  }));
}
