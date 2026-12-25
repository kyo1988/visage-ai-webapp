import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function component(file, route, locale = 'en') {
  const module = { exports: {} };
  const imports = {
    'next/link': { __esModule: true, default: ({ href, children, ...props }) =>
      React.createElement('a', { href, ...props }, children) },
    'next/image': { __esModule: true, default: () => null },
    'next/navigation': { usePathname: () => route },
    'react': { useEffect: () => {}, useState: () => [false, () => {}] },
    '@/app/lib/intl': {
      useLocale: () => locale,
      useTranslations: () => (name) => ({
        technology: 'Technology', useCases: 'Use Cases', poc: 'PoC',
        pricing: 'Pricing', contact: 'Contact', demo: 'Book a Demo',
        mobile: 'Book a 20-min Demo', menuOpen: 'Open menu', menuClose: 'Close menu',
      })[name] ?? name,
    },
    '@/app/lib/analytics': { track: () => {} },
    '../../app/lib/analytics': { track: () => {} },
    '@/app/lib/page-metadata': { supportPageMetadata: () => ({}) },
    '../common/LocaleSwitcher': { LocaleSwitcher: () => null },
    '../common/DemoButton': { DemoButton: () => React.createElement('span', null, 'Book a Demo') },
  };
  const transpiled = ts.transpileModule(read(file), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2020, esModuleInterop: true,
    },
  }).outputText;
  vm.runInNewContext(transpiled, {
    module, exports: module.exports, console,
    require: (name) => name in imports ? imports[name] : require(name),
  }, { filename: file });
  return module.exports;
}

test('EN and JA Privacy routes suppress B2B header and mobile fixed demo only', () => {
  for (const locale of ['en', 'ja']) {
    const route = `/${locale}/privacy`;
    assert.equal(component('components/layout/StickyHeader.tsx', route, locale).StickyHeader(), null);
    assert.equal(component('components/layout/MobileStickyCta.tsx', route, locale).default(), null);
  }
});

test('other B2B routes retain their existing sales navigation and mobile CTA', () => {
  for (const locale of ['en', 'ja']) {
    for (const route of [`/${locale}`, `/${locale}/pricing`, `/${locale}/demo`]) {
      const header = renderToStaticMarkup(component('components/layout/StickyHeader.tsx', route, locale).StickyHeader());
      const cta = renderToStaticMarkup(component('components/layout/MobileStickyCta.tsx', route, locale).default());
      assert.match(header, /Technology/);
      assert.match(header, /Pricing/);
      assert.match(header, /Book a Demo/);
      assert.match(cta, /Book a 20-min Demo/);
      assert.match(cta, new RegExp(`href="/${locale}/demo"`));
    }
  }
});

test('Privacy states confirmed handling and drops the claims that were wrong', () => {
  const source = read('app/[locale]/privacy/page.tsx');
  assert.doesNotMatch(source, /anonymized|Anonymous skin scores|匿名化された肌スコア|匿名化され、|匿名化スコア|QR-based|QR連携/);
  assert.match(source, /They are not anonymous data/);
  assert.match(source, /匿名化されたデータではありません/);
  assert.match(source, /It does not delete records saved in our cloud/);
  assert.match(source, /クラウドに保存した記録は消えません/);
  // Confirmed on 2026-12-23: no automatic deletion of cloud records. "30 days"
  // appears only for the weather error log and to correct the app's own wording.
  assert.match(source, /no automatic deletion is running today/);
  assert.match(source, /現在、自動削除は行っていません/);
  assert.equal(source.match(/30 days/g).length, 3);
  assert.equal(source.match(/30日/g).length, 2);
  // Holds only with the visage-ai-api log fix live. Publish that first.
  assert.match(source, /does not write them to its logs/);
  assert.match(source, /ログに書き出さず/);
  // Older app versions could upload face images; do not claim otherwise.
  assert.match(source, /Earlier versions of the app could save a cropped face image/);
  assert.match(source, /以前のバージョンのアプリでは/);
  for (const name of ['OpenWeather', 'OpenStreetMap', 'MapTiler', 'Crashlytics', 'ML Kit', 'Meta Pixel', 'Google Analytics', 'Vercel Web Analytics']) {
    assert.ok(source.split(name).length >= 3, `${name} must appear in both languages`);
  }
  for (const locale of ['en', 'ja']) {
    assert.doesNotMatch(read(`public/compliance/privacy-fallback-${locale}.html`), /sent only to|のみです/);
  }
});

test('No page can load Meta Pixel, with or without consent', () => {
  const files = ['app', 'components', 'content', 'lib', 'messages', 'pages', 'public']
    .flatMap((dir) => fs.readdirSync(path.join(root, dir), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(tsx?|jsx?|mjs|json|html|md)$/.test(entry.name))
      .map((entry) => path.relative(root, path.join(entry.parentPath ?? entry.path, entry.name))));
  assert.ok(files.length > 100);
  for (const file of files) {
    assert.doesNotMatch(read(file), /fbq|fbevents|connect\.facebook|facebook\.com\/tr|META_PIXEL/, file);
  }
  const policy = read('app/[locale]/privacy/page.tsx');
  assert.match(policy, /This website does not use Meta Pixel/);
  assert.match(policy, /Meta Pixelを使いません/);
});

test('Every page gives the same privacy contact as the app and the policy', () => {
  for (const file of ['app/[locale]/privacy/page.tsx', 'app/[locale]/contact/page.tsx', 'app/[locale]/dsr/page.tsx']) {
    assert.match(read(file), /kyoharada@visageaiconsulting\.com/, file);
    assert.doesNotMatch(read(file), /privacy@visageaiconsulting\.com/, file);
  }
});

test('Privacy returns to the original B2C /app route in both locales without modifying copy', () => {
  const privacy = component('app/[locale]/privacy/page.tsx', '/en/privacy').default;
  for (const locale of ['en', 'ja']) {
    const html = renderToStaticMarkup(privacy({ params: { locale } }));
    assert.match(html, /href="\/app"/);
    assert.match(html, /focus-visible:outline/);
    assert.match(html, new RegExp(locale === 'ja' ? 'Visage AIに戻る' : 'Back to Visage AI'));
    assert.match(html, new RegExp(locale === 'ja' ? '最終更新日: 2026年12月23日' : 'Last Updated: December 23, 2026'));
    assert.match(html, /mailto:/);
    assert.doesNotMatch(html, /Book a 20-min Demo/);
  }
  assert.match(read('app/app/page.tsx'), /href="\/en\/privacy"/);
});
