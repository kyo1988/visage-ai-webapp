import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { sharingUnavailable } from './app/lib/sharing-unavailable';

// B2B suspension (2026-11-18, owner-approved):
// Visage AI focuses on the consumer iPhone app. B2B pages are temporarily
// suspended WITHOUT deleting their sources, so B2B can resume by removing
// the rules below.
// - `/`, `/en`, `/ja` -> temporary 302 redirect to `/app`
// - B2B routes -> suspension notice with HTTP 404
// - `/api/demo-request`, `/api/whitepaper/submit` -> 410 Gone; the route
//   handlers never run, so no email is sent and nothing is stored
// - Legacy unprefixed redirects for kept pages (/privacy, /dsr, /contact)
//   are preserved from the previous middleware.

const LOCALES: readonly string[] = ['en', 'ja'];

// First path segment (after an optional locale prefix) of suspended routes.
const SUSPENDED_SEGMENTS = new Set([
  'cases',
  'product',
  'technology',
  'pricing',
  'demo',
  'recommendation-demo',
  'docs',
  'guide',
  'practices',
  'inbound-retail',
  'whitepaper',
  'store-demo',
  'direct-view',
  'security', // legacy unprefixed alias family for docs/security
]);

// Cover old unprefixed links and current locale-prefixed sharing routes.
const STOPPED_SHARE_PATH = /^\/(?:(?:ja|en)\/)?(?:report|result|direct-view|store-demo)(?:\/|$)/;

// First segments that are real addresses. Any other one is not a page: without this it
// would match /[locale], whose layout can only answer with an empty document.
const TOP_LEVEL = new Set(['app', 'learn', 'add', 'mcp', 'api', '.well-known']);

const STOPPED_APIS = new Set(['/api/demo-request', '/api/whitepaper/submit']);

// Unprefixed paths that keep their legacy 308 redirect to the /ja version.
const KEPT_UNPREFIXED = /^\/(privacy|dsr|contact)(\/|$)/;

function suspensionNotice(locale: string): NextResponse {
  const ja = locale === 'ja';
  const title = ja
    ? '法人向けサービスは一時休止しています'
    : 'Business services are temporarily suspended';
  const body = ja
    ? 'Visage AI は現在、消費者向けiPhoneアプリ「Visage AI: Skin Advisor」に注力しています。法人向け（B2B）サービスは一時休止中です。'
    : 'Visage AI is currently focused on our consumer iPhone app, Visage AI: Skin Advisor. Business (B2B) services are temporarily suspended.';
  const cta = ja ? 'アプリのページへ' : 'Go to the app page';
  const html = `<!doctype html>
<html lang="${ja ? 'ja' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} | Visage AI</title>
</head>
<body style="font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 48px 24px; color: #292723; background: #fbfaf7;">
<main style="max-width: 640px; margin: 0 auto;">
<h1 style="font-size: 24px; line-height: 1.4;">${title}</h1>
<p style="font-size: 15px; line-height: 1.8; color: #55504a;">${body}</p>
<p style="margin-top: 24px;"><a href="/app" style="color: #1f4fd8;">${cta} →</a></p>
</main>
</body>
</html>`;
  return new NextResponse(html, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}

export default function middleware(req: NextRequest) {
  const url = new URL(req.url);
  const p = url.pathname;

  if (STOPPED_SHARE_PATH.test(p)) {
    return sharingUnavailable(req);
  }

  // Stop form-submission APIs first: the handlers never run.
  if (STOPPED_APIS.has(p)) {
    return NextResponse.json(
      { error: 'gone', message: 'Submissions are temporarily suspended.' },
      { status: 410 }
    );
  }

  // Top entry points -> the consumer app landing page (temporary redirect,
  // exact matches only so kept sub-pages are never caught).
  if (p === '/' || p === '/en' || p === '/ja' || p === '/en/' || p === '/ja/') {
    url.pathname = '/app';
    const incoming = new URLSearchParams(url.search);
    url.search = '';
    // Only previously reviewed public campaign labels. No IDs, free text or duplicate keys.
    const allowed: Record<string, readonly string[]> = {
      utm_source: ['google', 'chatgpt.com', 'claude.ai', 'chat.openai.com', 'gemini.google.com', 'perplexity.ai', 'www.perplexity.ai', 'copilot.microsoft.com', 'threads', 'meta', 'instagram', 'qa', 'creator', 'qa_internal'],
      utm_medium: ['organic', 'ai-assistant', 'social', 'paid_social', 'manual', 'qa', 'internal_qa', 'readiness_test'],
      utm_campaign: ['visage_retest', 'owned-web-pvf-oct26', 'ai-chat-dec26', 'b1_lp_20261020', 'w1_message_test'],
    };
    for (const [key, values] of Object.entries(allowed)) {
      const supplied = incoming.getAll(key);
      if (supplied.length === 1 && values.includes(supplied[0])) url.searchParams.set(key, supplied[0]);
    }
    return NextResponse.redirect(url, 302);
  }

  const segments = p.split('/').filter(Boolean);
  const hasLocale = segments.length > 0 && LOCALES.includes(segments[0]);
  // Unprefixed legacy paths behaved as Japanese; keep that convention.
  const locale = hasLocale ? segments[0] : 'ja';
  const rest = hasLocale ? segments.slice(1) : segments;

  // Suspended B2B routes (locale-prefixed and unprefixed alike).
  if (rest.length > 0 && SUSPENDED_SEGMENTS.has(rest[0])) {
    return suspensionNotice(locale);
  }

  // Legacy behaviour for kept pages: /privacy, /dsr, /contact -> /ja/...
  if (!hasLocale && KEPT_UNPREFIXED.test(p)) {
    url.pathname = '/ja' + p;
    return NextResponse.redirect(url, 308);
  }

  if (segments.length > 0 && !hasLocale && !TOP_LEVEL.has(segments[0])) {
    url.pathname = '/404/not-a-page';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/report/:path*', '/:locale(ja|en)/report/:path*',
    '/result/:path*', '/:locale(ja|en)/result/:path*',
    '/direct-view/:path*', '/:locale(ja|en)/direct-view/:path*',
    '/store-demo/:path*', '/:locale(ja|en)/store-demo/:path*',
    '/((?!_next|favicon.ico|robots.txt|sitemap.xml|og.jpg|.*\\..*).*)',
  ],
};
