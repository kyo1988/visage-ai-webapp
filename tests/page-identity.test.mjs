// One <html> per page, the right language, and a name and address of its own (2026-12-26).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));
function load(file) {
  const module = { exports: {} };
  const js = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  vm.runInNewContext(js, { module, exports: module.exports, require, process: { env: {} }, URL }, { filename: file });
  return module.exports;
}

test('every part of the site has exactly one outer <html>', () => {
  assert.ok(!exists('app/layout.tsx'), 'a shared root layout would put a second <html> around /ja and /en');
  for (const part of fs.readdirSync(path.join(root, 'app'), { withFileTypes: true })) {
    if (!part.isDirectory()) continue;
    const files = fs.readdirSync(path.join(root, 'app', part.name), { recursive: true }).map(String);
    if (!files.some((file) => /(^|\/)page\.tsx$/.test(file))) continue;
    const layout = read(`app/${part.name}/layout.tsx`);
    const own = (layout.match(/<html[\s>]/g) ?? []).length + (layout.match(/<RootDocument[\s>]/g) ?? []).length;
    assert.equal(own, 1, part.name);
    for (const file of files.filter((name) => /\/layout\.tsx$/.test(name))) assert.doesNotMatch(read(`app/${part.name}/${file}`), /<html[\s>]|<RootDocument[\s>]/, file);
  }
  assert.match(read('app/[locale]/layout.tsx'), /<html lang=\{locale\}/);
  // Counting visits still needs consent, on every page.
  for (const file of ['app/[locale]/layout.tsx', 'components/layout/RootDocument.tsx']) assert.match(read(file), /<VercelMarketingAnalytics deploymentIsProduction/, file);
});

test('no page reads the request to learn its language', () => {
  for (const file of ['app/app/layout.tsx', 'app/learn/layout.tsx', 'app/[locale]/layout.tsx', 'components/layout/RootDocument.tsx']) assert.doesNotMatch(read(file), /next\/headers/, file);
});

test('policy and support pages have their own title and one original address', () => {
  const { supportPageMetadata } = load('app/lib/page-metadata.ts');
  const both = { en: { title: 'E', description: 'e' }, ja: { title: 'J', description: 'j' } };
  const base = 'https://www.visageaiconsulting.com';
  assert.equal(supportPageMetadata('ja', 'privacy', both).alternates.canonical, `${base}/ja/privacy`);
  assert.equal(supportPageMetadata('en', 'privacy', both).alternates.canonical, `${base}/en/privacy`);
  assert.deepEqual({ ...supportPageMetadata('ja', 'privacy', both).alternates.languages }, { en: `${base}/en/privacy`, ja: `${base}/ja/privacy`, 'x-default': `${base}/en/privacy` });
  const english = supportPageMetadata('ja', 'contact', { en: both.en });
  assert.equal(english.alternates.canonical, `${base}/en/contact`);
  assert.equal(english.alternates.languages, undefined);
  for (const file of ['privacy/page.tsx', 'terms/page.tsx', 'contact/page.tsx', 'dsr/layout.tsx']) {
    const source = read(`app/[locale]/${file}`);
    assert.match(source, /supportPageMetadata\(params\.locale/);
    assert.match(source, /Visage AI: Skin Advisor/);
  }
});

test('the pages in the sitemap can be reached from the app page', () => {
  const page = read('app/app/page.tsx');
  for (const link of ['/learn', '/en/privacy', '/en/terms', '/en/contact', '/learn/share-skin-readings-with-ai-assistant-without-photos']) assert.ok(page.includes(`href="${link}"`), link);
  assert.match(read('app/learn/page.tsx'), /href="\/ja\/learn"/);
  assert.match(read('app/[locale]/privacy/page.tsx'), /href="\/en\/dsr"/);
});

test('an address that is not a page is answered by the ordinary 404 page', () => {
  const known = [...read('middleware.ts').match(/TOP_LEVEL = new Set\(\[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const parts = fs.readdirSync(path.join(root, 'app'), { withFileTypes: true }).filter((part) => part.isDirectory() && !/^[([]/.test(part.name));
  for (const part of parts) {
    const files = fs.readdirSync(path.join(root, 'app', part.name), { recursive: true }).map(String);
    // report and direct-view are stopped before this rule.
    if (!files.some((file) => /(^|\/)(page|route)\.tsx?$/.test(file)) || ['report', 'direct-view'].includes(part.name)) continue;
    assert.ok(known.includes(part.name), `${part.name} would answer 404`);
  }
});
