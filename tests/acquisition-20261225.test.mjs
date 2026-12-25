// The search and referral work of 2026-12-25. Later releases must keep it.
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
function load(file, globals = {}, imports = {}) {
  const module = { exports: {} };
  const js = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
  vm.runInNewContext(js, { module, exports: module.exports, require: (name) => imports[name] ?? require(name), URL, URLSearchParams, ...globals }, { filename: file });
  return module.exports;
}
const middleware = load('middleware.ts', {}, { './app/lib/sharing-unavailable': load('app/lib/sharing-unavailable.ts') }).default;
const visit = (address) => middleware(new Request('https://www.visageaiconsulting.com' + address));
const stored = new Map();
const memory = { getItem: (key) => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) };
const labels = (search) => JSON.parse(JSON.stringify(load('app/lib/utm-capture.ts', { window: { location: { search } }, sessionStorage: memory }).getCurrentUtms()));

test('the way in from / keeps known campaign labels and nothing else', () => {
  for (const from of ['/', '/en', '/ja', '/en/', '/ja/']) {
    const answer = visit(from + '?utm_source=chatgpt.com&utm_medium=ai-assistant&utm_campaign=someone@example.com&gclid=1&email=x&next=https://evil.example');
    assert.equal(answer.status, 302);
    assert.equal(answer.headers.get('location'), 'https://www.visageaiconsulting.com/app?utm_source=chatgpt.com&utm_medium=ai-assistant');
  }
  assert.equal(visit('/').headers.get('location'), 'https://www.visageaiconsulting.com/app');
  assert.equal(visit('/?utm_source=google&utm_source=qa').headers.get('location'), 'https://www.visageaiconsulting.com/app');
});

test('the redirect and the page accept the same labels', () => {
  const quoted = (file, key) => {
    const list = read(file).match(new RegExp(key + String.raw`: \[([^\]]*)\]`));
    assert.ok(list, file + ' ' + key);
    return [...list[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
  };
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const values = quoted('middleware.ts', key);
    assert.ok(values.length > 3);
    assert.deepEqual(values, quoted('app/lib/utm-capture.ts', key));
    for (const value of values) assert.deepEqual(labels(`?${key}=${value}`), { [key]: value });
  }
  assert.deepEqual(labels('?utm_source=jane.doe&utm_content=free%20text'), {});
});

test('stopped business pages and forms stay stopped', () => {
  for (const [address, status] of [['/ja/pricing', 404], ['/en/demo', 404], ['/api/demo-request', 410], ['/api/whitepaper/submit', 410], ['/privacy', 308]]) assert.equal(visit(address).status, status, address);
});

test('only addresses that are not the official one are kept out of search', async () => {
  const rule = (await require(path.join(root, 'next.config.js')).headers()).find((r) => r.has);
  assert.deepEqual(rule.headers, [{ key: 'X-Robots-Tag', value: 'noindex' }]);
  const host = new RegExp('^' + rule.has[0].value + '$');
  assert.ok(host.test('visage-ai-webapp-git-main.vercel.app'));
  for (const name of ['www.visageaiconsulting.com', 'visageaiconsulting.com', 'fakevercel.app']) assert.ok(!host.test(name), name);
});

test('the app page says which app it is and leads to the guides', () => {
  const page = read('app/app/page.tsx'), layout = read('app/app/layout.tsx');
  assert.match(page, /Visage AI: Skin Advisor for iPhone/);
  assert.match(page, /By Kyoichiro Harada · App Store ID 6748892785/);
  assert.match(layout, /const TITLE = "Visage AI: Skin Advisor \| Photo Progress Tracker for iPhone"/);
  assert.match(layout, /author: \{ "@type": "Person", name: "Kyoichiro Harada" \}/);
  for (const guide of ['/learn', '/learn/how-to-track-skincare-routine-progress', '/learn/do-i-need-another-skincare-product']) assert.ok(page.includes(`href="${guide}"`), guide);
  assert.match(read('content/b2c-search-pages.ts'), /How do I compare readings from two dates\?/);
});

test('the sitemap lists each page once, pairs the languages the pages declare, and claims no made-up update time', () => {
  const pages = load('content/b2c-search-pages.ts');
  const env = { process: { env: {} } };
  const list = load('app/sitemap.ts', env, { '@/content/b2c-search-pages': pages }).default();
  const base = 'https://www.visageaiconsulting.com';
  const urls = list.map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(list.every((entry) => !('lastModified' in entry)));
  for (const entry of list) {
    const languages = entry.alternates?.languages;
    if (!languages) continue;
    assert.ok([languages.en, languages.ja].includes(entry.url));
    assert.equal(languages['x-default'], languages.en);
    for (const other of [languages.en, languages.ja]) {
      const pair = list.find((candidate) => candidate.url === other);
      assert.deepEqual({ ...pair.alternates.languages }, { ...languages });
    }
  }
  // The same pairs as the ones in the article pages themselves.
  const declared = [...read('app/learn/[slug]/page.tsx').match(/JAPANESE_EQUIVALENTS[^{]*\{([^}]*)\}/)[1].matchAll(/"([^"]+)": "([^"]+)"/g)];
  const listed = list.filter((entry) => entry.alternates && entry.url.startsWith(base + '/learn/')).map((entry) => [entry.url, entry.alternates.languages.ja]);
  assert.deepEqual(JSON.parse(JSON.stringify(listed)).sort(), declared.map(([, en, ja]) => [`${base}/learn/${en}`, `${base}/ja/learn/${ja}`]).sort());
});
