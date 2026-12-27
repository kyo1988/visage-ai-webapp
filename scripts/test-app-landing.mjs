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
const en = JSON.parse(read('messages/en.json'));
const ja = JSON.parse(read('messages/ja.json'));
const copy = en.landing.consumerApp;
const destination = 'https://apps.apple.com/app/visage-ai-skin-advisor/id6748892785?pt=127999842&ct=owned-web-pvf-oct26&mt=8';

function load(file, imports = {}, globals = {}) {
  const module = { exports: {} };
  const js = ts.transpileModule(read(file), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(js, {
    module, exports: module.exports, URLSearchParams,
    process: { env: { NEXT_PUBLIC_GA_ID: 'G-QA-LOCAL-ONLY' } },
    console: { log() {}, warn() {} },
    require: (name) => name in imports ? imports[name] : name === '@/content/app-facts' ? facts : require(name),
    ...globals,
  }, { filename: file });
  return module.exports;
}

const facts = load('content/app-facts.ts');
const store = load('app/lib/app-store-link.ts', {}, { URL });

test('installs from an AI assistant are counted apart, and nothing is guessed', () => {
  const { appStoreUrl, APP_STORE_URL, APP_STORE_URL_FROM_CHAT } = store;
  assert.equal(APP_STORE_URL, destination);
  assert.equal(APP_STORE_URL_FROM_CHAT, destination.replace('owned-web-pvf-oct26', 'ai-chat-dec26'));
  for (const source of ['chatgpt.com', 'ChatGPT.com ', 'www.perplexity.ai']) {
    assert.equal(appStoreUrl(source, ''), APP_STORE_URL_FROM_CHAT, source);
  }
  assert.equal(appStoreUrl(undefined, 'https://claude.ai/'), APP_STORE_URL_FROM_CHAT);
  assert.equal(appStoreUrl(undefined, 'https://gemini.google.com/app'), APP_STORE_URL_FROM_CHAT);
  for (const [source, referrer] of [[undefined, undefined], ['google', 'https://www.google.com/'], ['notchatgpt.com', ''], ['', 'https://chatgpt.com.example.invalid/'], ['', 'not an address']]) {
    assert.equal(appStoreUrl(source, referrer), APP_STORE_URL, `${source} ${referrer}`);
  }
});

test('a person who came from a chat, or sits at a computer, sees the next step', () => {
  const html = renderToStaticMarkup(page());
  assert.ok(html.indexOf('href="#from-a-chat"') < html.indexOf('Keep the day simple.'));
  assert.equal(html.split('id="from-a-chat"').length, 2);
  assert.ok(html.slice(html.indexOf('id="from-a-chat"')).indexOf(facts.CHAT_RETURN_QUESTION) < 120);
  assert.ok(html.includes('QR code that opens this page on an iPhone'));
  const add = read('app/add/page.tsx');
  assert.ok(add.indexOf('Get it first') < add.indexOf('Copy and open Visage AI'));
});

test('the page says what the app is, in the same words as its structured data', () => {
  const html = renderToStaticMarkup(page());
  for (const { question, answer } of facts.APP_QUESTIONS) {
    assert.ok(html.includes(question)); assert.ok(html.includes(answer));
  }
  const all = JSON.stringify(facts);
  assert.match(all, /says it has not compared them and gives the reason/);
  // Measured on the phone, app 4.14.0 and later.
  assert.match(all, /that alone can move a reading/);
  assert.match(all, /does not check the color of the light or makeup/);
  assert.match(all, /higher is not better or worse/);
  assert.doesNotMatch(all, /improve|diagnos|treat|best|accurate|ChatGPT|Gemini|Claude/i);
  // What sharing does and does not do (app 4.12.0 and later).
  assert.match(all, /your photo is not included/);
  assert.match(all, /does not send it for you/);
  assert.match(all, /if you turn that on in Settings/);
  // Products beside the readings (app 4.15.0 and later).
  assert.match(all, /does not show that a product caused a change/);
  // One reminder, only when asked for (app 4.17.0 and later).
  assert.match(all, /Only if you ask/);
  assert.match(all, /shown once and does not repeat/);
  const layout = read('app/app/layout.tsx');
  assert.match(layout, /application\/ld\+json/);
  assert.match(layout, /appArgument: `\$\{base\}\/app`/);
  assert.doesNotMatch(layout, /aggregateRating|review/i);
  assert.ok(destination.startsWith(facts.APP_FACTS.storeUrl));
});

function elements(node, found = []) {
  if (Array.isArray(node)) { node.forEach((child) => elements(child, found)); return found; }
  if (!React.isValidElement(node)) return found;
  if (typeof node.type === 'function') return elements(node.type(node.props), found);
  found.push(node);
  elements(node.props.children, found);
  return found;
}

function page(track = () => {}, utms = {}) {
  return load('app/app/page.tsx', {
    'next/image': { __esModule: true, default: ({ priority: _priority, ...props }) => React.createElement('img', props) },
    '@/messages/en.json': en,
    '@/app/lib/analytics': { track },
    '@/app/lib/utm-capture': { getCurrentUtms: () => utms },
    '@/app/lib/app-store-link': store,
    './AppQr': load('app/app/AppQr.tsx'),
    '@/components/analytics/marketingClickTracking': { trackConsentedMarketingClick: () => {} },
  }).default();
}

test('the page that takes a chat list to the app keeps the names in the browser', () => {
  const { readChatProducts } = load('app/lib/chat-products.ts');
  const list = (hash) => Array.from(readChatProducts(hash));
  assert.deepEqual(list('#p=Cleanser:%20Some%20Cleanser&p=Other%20Serum%2010%25%20%2B%20Zinc'),
    ['Cleanser: Some Cleanser', 'Other Serum 10% + Zinc']);
  assert.deepEqual(list('#p=Some+Balm+Duo+'), ['Some Balm Duo+']);
  assert.deepEqual(list('#p=Same%20Name&p=Same%20Name'), ['Same Name']);
  for (const bad of ['', '#top', '#p=', '#p=%E3%81', '#p=a%0Ab%0Acd', `#p=${'x'.repeat(101)}`,
    '#p=Visit%20https%3A%2F%2Fexample.invalid', '#p=Write%20to%20a%40example.invalid']) {
    assert.deepEqual(list(bad), [], bad);
  }
  assert.equal(list('#' + Array.from({ length: 40 }, (_, i) => `p=Serum%20${i}`).join('&')).length, 12);

  // The app up to 4.20 needs the space after the step.
  assert.deepEqual(list('#p=Cleanser:CeraVe%20Foaming&p=Serum%3AOther%20Serum&p=Toner%20:Some%20Toner'),
    ['Cleanser: CeraVe Foaming', 'Serum: Other Serum', 'Toner: Some Toner']);
  assert.deepEqual(list('#p=' + encodeURIComponent('洗顔:セラヴィ クレンザー') + '&p=日焼け止め：ビオレUV SPF50+'),
    ['洗顔: セラヴィ クレンザー', '日焼け止め：ビオレUV SPF50+']);
  assert.deepEqual(list('#p=Brand%20Ratio%201:1%20Serum'), ['Brand Ratio 1:1 Serum']);
  // Signs a writer left as they are.
  assert.deepEqual(list('#p=Serum:Niacinamide%2010%%20+%20Zinc%201%&p=Serum:Vitamin C 15% Serum'),
    ['Serum: Niacinamide 10% + Zinc 1%', 'Serum: Vitamin C 15% Serum']);
  assert.deepEqual(list('#p=Moisturizer:Fresh%20&%20Co%20Cream&p=Serum:Next%20One'),
    ['Moisturizer: Fresh & Co Cream', 'Serum: Next One']);
  assert.deepEqual(list('#p=Cleanser:One%20Thing&amp;p=Serum:Two%20Things'), ['Cleanser: One Thing', 'Serum: Two Things']);
  assert.deepEqual(list('#p=Serum:One%20Thing&utm_source=chat&x'), ['Serum: One Thing']);
  assert.deepEqual(list('#p=Cleanser:CeraVe%2520Foaming'), ['Cleanser: CeraVe Foaming']);
  for (const bad of ['#p=https%253A%252F%252Fexample.invalid%2520x', '#p=Serum:https://example.invalid', '#p=a%250Ab%2520c']) {
    assert.deepEqual(list(bad), [], bad);
  }
  for (const name of ["L'Oréal Revitalift 1.5%", 'La Roche-Posay Cicaplast Baume B5+', 'Dr.Jart+ Ceramidin (50 ml)',
    'No.3 Skin/Softening #3', 'Fresh & Co "Soy" Cream', 'メラノCC 薬用しみ集中対策 美容液', '메디힐 티트리 패드', 'Crème 3-en-1 = Duo?']) {
    assert.deepEqual(list('#p=' + encodeURIComponent(`Serum:${name}`)), [`Serum: ${name}`]);
  }

  const page = read('app/add/page.tsx');
  assert.match(page, /window\.location\.href = "visageai:\/\/routine";/);
  for (const file of ['app/add/page.tsx', 'app/add/layout.tsx', 'app/lib/chat-products.ts']) {
    assert.doesNotMatch(read(file), /gtag|analytics"|track\(|console\.|fetch\(|Storage|cookie/i, file);
  }
  assert.match(read('app/add/layout.tsx'), /index: false/);
  assert.match(read('components/analytics/VercelMarketingAnalytics.tsx'), /pathname\.startsWith\("\/add"\)\) return false/);
  // Without this the link would open the app, with the names in it.
  assert.doesNotMatch(read('public/.well-known/apple-app-site-association'), /add/);
});

test('editorial product-first hero matches reviewed direction, preserves source screens and footer', () => {
  const tree = page();
  const all = elements(tree);
  assert.equal(all.filter((el) => el.type === 'h1').length, 1);
  const html = renderToStaticMarkup(tree);
  assert.ok(html.includes('See how your skin'));
  assert.ok(html.includes('looks in one photo.'));
  assert.ok(html.includes('Five plain readings, next to your earlier records.'));
  assert.ok(html.includes('Take or choose a photo'));
  assert.ok(html.includes('Example with sample data · yours will differ'));
  assert.ok(html.includes('Keep the day simple.'));
  assert.ok(html.includes('Look back, with context.'));
  assert.ok(html.includes('Higher is not better or worse.'));
  assert.ok(html.includes('Not a medical diagnosis.'));
  assert.ok(!html.includes('Less guessing.'));
  const order = ['See how your skin', 'Take or choose a photo', 'Example with sample data', 'Get Visage AI', 'Keep the day simple.', 'Look back, with context.'];
  for (let i = 1; i < order.length; i++) assert.ok(html.indexOf(order[i - 1]) < html.indexOf(order[i]));
  assert.ok(html.includes(copy.freeLabel));
  assert.ok(all.some((el) => el.type === 'a' && el.props.href === '/en/privacy'));
  assert.ok(all.some((el) => el.type === 'a' && el.props.href === '/en/contact'));
});

test('premium-clean LP keeps one restrained visual system without decorative badges, gradients or fake proof', () => {
  const source = read('app/app/page.tsx');
  for (const pattern of [/blur-3xl/, /radial-gradient/, /rounded-full/, /shadow-\[/, /bg-\[#f0ebf4\]/]) {
    assert.doesNotMatch(source, pattern);
  }
  assert.match(source, /bg-\[#fbfaf7\]/);
  assert.match(source, /aspect-\[3\.1\]/);
  assert.match(source, /photo-input-still-life\.webp/);
  assert.doesNotMatch(source, /photo-input-editorial\.svg|hand holding an iPhone/);
  assert.doesNotMatch(source, /photo-input-moment\.svg/);
  assert.match(source, /bg-\[#292b28\]/);
  assert.match(source, /Example with sample data/);
  assert.match(source, /Cosmetic information only/);
  assert.equal((source.match(/report-readings\.png/g) || []).length, 1);
  // Screens and claims from before 4.11.0 must not come back.
  assert.doesNotMatch(source, /app-landing\/496\/[a-z-]+\.png|[?&]ppid=|suggested priority|One possible priority/i);
  assert.equal((source.match(/<Image/g) || []).length, 4);
  assert.doesNotMatch(source, /id="priority"/);
  const html = renderToStaticMarkup(page());
  assert.ok(html.indexOf('Get Visage AI') > html.indexOf('Example with sample data'));
});

test('copy distinguishes category presence and readings from efficacy claims', () => {
  assert.match(copy.step3Body, /based only on the categories you listed/);
  assert.match(copy.step3Body, /does not mean you need to buy a product/);
  assert.match(copy.heroBody, /Higher is not better or worse/);
  assert.doesNotMatch(JSON.stringify(copy), /priority/i);
  assert.doesNotMatch(JSON.stringify(ja.landing.consumerApp), /優先事項|Priority/);
  assert.match(copy.routineLimit, /category presence only/);
  for (const limit of ['ingredient compatibility', 'product effectiveness', 'consistent use', 'whole routine']) assert.ok(copy.routineLimit.includes(limit));
  assert.match(copy.screenDisclosure, /sample data, not a customer analysis/);
  assert.match(copy.journeyBody, /does not prove that skin has improved/);
  assert.equal(copy.trustMedical, 'Cosmetic information, not a medical diagnosis');
});

test('every CTA entrance keeps the canonical destination and the existing event payload with QA UTMs', () => {
  const events = [];
  const utms = { utm_source: 'qa', utm_medium: 'manual', utm_campaign: 'b1_lp_20261020', utm_term: 'consent_accept', utm_content: 'hero' };
  const links = elements(page((...args) => events.push(args), utms)).filter((el) => el.props['data-analytics-id'] === 'app_store_cta_click');
  const from = ['header', 'hero', 'closing'];
  assert.equal(links.length, from.length);
  links.forEach((link, i) => {
    assert.equal(link.props.href, destination);
    assert.equal(link.props.children, i === 0 ? 'Get it on the App Store' : 'Get Visage AI');
    assert.ok(!/rounded-full|bg-\[|border-/.test(link.props.className), 'CTA must remain buttonless');
    assert.match(link.props.className, /underline/);
    assert.equal(link.props.target, '_blank');
    assert.match(link.props.rel, /noopener/);
    link.props.onClick();
    assert.equal(events[i][0], 'app_store_cta_click');
    assert.deepEqual(JSON.parse(JSON.stringify(events[i][1])), { from: from[i], page: '/app', ...utms });
  });
});

test('existing UTM capture survives navigation without sending QA or user identifiers into the fixed App Store URL', () => {
  const storage = new Map();
  const window = { location: { search: '?utm_source=qa&utm_medium=manual&utm_campaign=b1_lp_20261020&utm_content=qa_test&diagnosisId=not-forwarded' } };
  const utm = load('app/lib/utm-capture.ts', {}, { window, sessionStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) } });
  utm.captureUtms();
  window.location.search = '';
  assert.equal(utm.getCurrentUtms().utm_campaign, 'b1_lp_20261020');
  assert.equal(utm.getCurrentUtms().diagnosisId, undefined);
  assert.deepEqual([...new URL(destination).searchParams.keys()], ['pt', 'ct', 'mt']);
});

for (const choice of ['granted', 'denied']) {
  test(`PR #47 consent ${choice} is immediately queued as Arguments, persists and closes`, () => {
    const storage = new Map();
    const window = { dataLayer: [], dispatchEvent() {} };
    let visible = false;
    const effects = [];
    const Banner = load('app/app/AppCookieBanner.tsx', {
      react: { useState: () => [visible, (next) => { visible = next; }], useEffect: (effect) => effects.push(effect) },
    }, { window, Event: class { constructor(type) { this.type = type; } }, localStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) } }).default;
    assert.equal(Banner(), null);
    effects.shift()();
    assert.equal(visible, true);
    const button = elements(Banner()).filter((el) => el.type === 'button').find((el) => el.props.children === (choice === 'granted' ? 'Accept' : 'Decline'));
    button.props.onClick();
    assert.equal(visible, false);
    assert.equal(storage.get('ga_consent'), choice);
    const command = window.dataLayer.at(-1);
    assert.equal(Object.prototype.toString.call(command), '[object Arguments]');
    assert.equal(command[0], 'consent');
    assert.equal(command[1], 'update');
    assert.equal(command[2].analytics_storage, choice);
    assert.equal(command[2].ad_storage, choice);
    assert.equal(Banner(), null);
  });
}

test('CTA dispatch still reaches the existing GA4 gtag adapter', () => {
  const calls = [];
  const window = { gtag: (...args) => calls.push(args) };
  const ga = load('app/lib/gtag.ts', {}, { window });
  const dispatched = [];
  window.dispatchEvent = (event) => dispatched.push(event);
  const analytics = load('app/lib/analytics.ts', { './gtag': ga }, { window, CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init.detail; } } });
  const links = elements(page(analytics.track, { utm_source: 'qa' })).filter((el) => el.props['data-analytics-id'] === 'app_store_cta_click');
  links[0].props.onClick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'event');
  assert.equal(calls[0][1], 'app_store_cta_click');
  assert.equal(calls[0][2].utm_source, 'qa');
  assert.equal(dispatched[0].detail.id, 'app_store_cta_click');
});

test('EN/JA new copy has complete key parity without replacing localized site messages', () => {
  assert.deepEqual(Object.keys(copy).sort(), Object.keys(ja.landing.consumerApp).sort());
  for (const [key, value] of Object.entries(ja.landing.consumerApp)) {
    assert.equal(typeof value, 'string');
    assert.ok(value.length > 0);
    if (!['step2Eyebrow', 'step3Eyebrow'].includes(key)) assert.notEqual(value, copy[key]);
  }
  assert.ok(ja.nav.product.includes('製品') || ja.nav.product.includes('プロダクト'));
  assert.ok(en.nav.product);
});

test('a true-screen image-led hero precedes honest saved-routine and journey captures', () => {
  const all = elements(page());
  const images = all.filter((el) => el.type === 'img');
  assert.deepEqual(images.map((el) => el.props.src), [
    '/images/app-landing/496/photo-input-still-life.webp',
    '/images/app-landing/411/report-readings.png',
    '/images/app-landing/411/action-plan-routine.png',
    '/images/app-landing/411/skin-journey.png',
  ]);
  assert.deepEqual(images.map((el) => [el.props.width, el.props.height]), [
    [820, 265], [1206, 1490], [1206, 1310], [1206, 1830],
  ]);
  assert.ok(images.every((el) => el.props.alt.length > 20));
  assert.ok(!images.some((el) => /hand holding|person holding|face portrait/i.test(el.props.alt)));
  const html = renderToStaticMarkup(page());
  assert.ok(html.indexOf('Take or choose a photo') < html.indexOf('Example with sample data'));
  assert.ok(html.indexOf('Example with sample data') < html.indexOf('Keep the day simple.'));
  assert.ok(html.indexOf('Keep the day simple.') < html.indexOf('Look back, with context.'));
  assert.ok(html.includes('Buying more is always optional.'));
  assert.ok(html.includes('not on your photo readings'));
  assert.ok(html.includes('Changes are not proof'));
  assert.ok(!html.includes('Analyze Again'));
});

test('Product Value First metadata is aligned and shares a real picture', () => {
  const { metadata } = load('app/app/layout.tsx', {
    'next/script': { __esModule: true, default: () => null },
    './AppCookieBanner': { __esModule: true, default: () => null },
    '@/components/layout/RootDocument': { __esModule: true, default: () => null },
    '@/app/lib/page-metadata': load('app/lib/page-metadata.ts'),
  }, { URL });
  assert.equal(metadata.title, 'Visage AI: Skin Advisor | Photo Progress Tracker for iPhone');
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.twitter.title, metadata.title);
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.twitter.description, metadata.description);
  assert.match(metadata.description, /Five plain readings/);
  assert.match(metadata.description, /Skin Journey on iPhone/);
  assert.equal(metadata.itunes.appId, '6748892785');
  assert.ok(metadata.alternates.canonical.endsWith('/app'));
  assert.match(metadata.description, /not a medical diagnosis/);
  assert.equal(metadata.twitter.card, 'summary_large_image');
  assert.equal(metadata.openGraph.images[0].url, '/og.jpg');
  assert.equal(metadata.twitter.images[0].url, '/og.jpg');
  // A real picture of the stated size, not the 71-byte placeholder of 2025.
  const picture = fs.readFileSync(path.join(root, 'public/og.jpg'));
  assert.ok(picture.length > 20000 && picture.length < 400000);
  assert.equal(picture.readUInt16BE(0), 0xffd8);
  let at = 2;
  while (![0xffc0, 0xffc2].includes(picture.readUInt16BE(at))) at += 2 + picture.readUInt16BE(at + 2);
  assert.deepEqual([picture.readUInt16BE(at + 7), picture.readUInt16BE(at + 5)], [1200, 630]);
});

test('the way the next photo is matched is said with its limits, and the policy names what is kept', () => {
  const facts = read('content/app-facts.ts');
  assert.ok(facts.includes('Does it help me take the next photo the same way as the last one?'));
  assert.ok(facts.includes('It cannot make two photos identical'));
  const policy = read('app/[locale]/privacy/page.tsx');
  assert.ok(policy.includes('The camera picture itself is not kept.'));
  assert.ok(policy.includes('映像そのものは保存しません。'));
});
