import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadData, generate, render, validate } from '../scripts/generate-goods.mjs';

const data = loadData();
const clone = () => structuredClone(data);
const template = fs.readFileSync(new URL('../templates/goods.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const html = generate();

const OFFICIAL_PRODUCT_URLS = [
  'https://suzuri.jp/yuki_PHZ/20162652/sticker/m/white',
  'https://suzuri.jp/yuki_PHZ/20162652/can-badge/75mm/white',
  'https://suzuri.jp/yuki_PHZ/20162652/acrylic-keychain/50x50mm/clear',
  'https://suzuri.jp/yuki_PHZ/21917297/mug/m/white',
  'https://suzuri.jp/yuki_PHZ/21917363/flat-pouch/s/natural',
  'https://suzuri.jp/yuki_PHZ/21917387/masking-tape/15mm/white',
  'https://suzuri.jp/yuki_PHZ/20162965/sticker/m/white',
  'https://suzuri.jp/yuki_PHZ/20162965/can-badge/75mm/white',
  'https://suzuri.jp/yuki_PHZ/20162965/acrylic-keychain/50x50mm/clear',
  'https://suzuri.jp/yuki_PHZ/18957524/can-badge/75mm/white',
  'https://suzuri.jp/yuki_PHZ/18957524/sticker/m/white',
  'https://suzuri.jp/yuki_PHZ/18917174/sticker/m/white',
  'https://suzuri.jp/yuki_PHZ/18917174/acrylic-keychain/50x50mm/clear',
];

test('generated GOODS HTML is current and keeps required meta', () => {
  validate(data);
  assert.equal(html, fs.readFileSync(new URL('../public/goods/index.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n'));
  for (const token of [
    '<title>GOODS｜道具と物語のあいだ｜PEAKHEADZ</title>',
    'rel="canonical" href="https://peakheadz.com/goods/"',
    'property="og:url" content="https://peakheadz.com/goods/"',
    'property="og:image" content="https://peakheadz.com/assets/phzlogo1.png"',
    'name="theme-color" content="#0a0a0a"',
    'id="main"',
    '本文へ進む',
    'href="/connect"',
    'href="/privacy/"',
  ]) assert.ok(html.includes(token), token);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/<h2\b/g) || []).length, 4);
});

test('official thirteen product links, alt text and local images match the existing SUZURI shop data', () => {
  assert.equal(data.config.products.length, 13);
  assert.deepEqual(data.config.products.map((p) => p.url), OFFICIAL_PRODUCT_URLS);
  assert.equal(new Set(data.config.products.map((p) => p.id)).size, 13);
  for (const product of data.config.products) {
    assert.ok(product.alt && product.alt.length > 8);
    assert.match(product.image, /^\/assets\/goods\/[a-z0-9-]+\.webp$/);
    assert.ok(fs.existsSync(new URL('../public' + product.image, import.meta.url)), product.image);
    assert.ok(html.includes('href="' + product.url + '"'), product.id);
    assert.ok(html.includes('alt="' + product.alt.replaceAll('&', '&amp;').replaceAll('"', '&quot;') + '"'), product.id);
    assert.ok(html.includes('aria-label="' + product.title + 'の' + product.type + 'をSUZURIで見る"'), product.id);
  }
  const pageImageSrcs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(pageImageSrcs.slice(0, 2), ['/assets/goods/shimarisu-v2-idle.png', '/assets/goods/dake-logo.png']);
  for (const src of pageImageSrcs) assert.ok(src.startsWith('/assets/goods/'), src);
  assert.ok(fs.existsSync(new URL('../public/assets/goods/shimarisu-v2-idle.png', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../public/assets/goods/dake-logo.png', import.meta.url)));
  assert.equal((html.match(/class="goods-product-card"/g) || []).length, 13);
  for (const card of html.matchAll(/<a class="goods-product-card"[^>]+>/g)) {
    assert.ok(card[0].includes('target="_blank" rel="noopener noreferrer"'));
  }
  assert.equal((html.match(/SUZURIで最新価格・詳細を見る/g) || []).length, 13);
});

test('new mug, pouch and tape stay in the shimarisu series with official URLs and owner images', () => {
  const added = [
    ['shimarisu-mug', 'しまりすくん マグカップ「そっと側に。」', 'マグカップ', 'https://suzuri.jp/yuki_PHZ/21917297/mug/m/white', '/assets/goods/shimarisu-mug.webp'],
    ['shimarisu-pouch', 'しまりすくん フラットポーチ「そっと側に。」', 'フラットポーチ', 'https://suzuri.jp/yuki_PHZ/21917363/flat-pouch/s/natural', '/assets/goods/shimarisu-pouch.webp'],
    ['shimarisu-tape', 'しまりすくんとDAKE マスキングテープ', 'マスキングテープ', 'https://suzuri.jp/yuki_PHZ/21917387/masking-tape/15mm/white', '/assets/goods/shimarisu-tape.webp'],
  ];
  for (const [id, title, type, url, image] of added) {
    const product = data.config.products.find((item) => item.id === id);
    assert.ok(product, id);
    assert.equal(product.series, 'shimarisu');
    assert.equal(product.title, title);
    assert.equal(product.type, type);
    assert.equal(product.url, url);
    assert.equal(product.image, image);
    assert.ok(!('price' in product));
    assert.ok(fs.existsSync(new URL('../public' + image, import.meta.url)));
    assert.ok(html.includes('href="' + url + '"'));
  }
  const shimarisu = html.slice(html.indexOf('id="series-shimarisu"'), html.indexOf('id="series-dake"'));
  for (const [id, , , url] of added) assert.ok(shimarisu.includes('href="' + url + '"'), id);
  assert.equal((shimarisu.match(/class="goods-product-card"/g) || []).length, 6);
  assert.ok(!html.includes('小さな道具とステッカー'));
  assert.ok(html.includes('<strong>ユキズ</strong><span>道具と物語のあいだ</span>'));
});

test('static page does not fix prices or product counts and keeps unknown values on SUZURI', () => {
  for (const product of data.config.products) {
    assert.ok(!('price' in product));
  }
  for (const text of [html, fs.readFileSync(new URL('../data/goods.json', import.meta.url), 'utf8')]) {
    assert.ok(!/\d{3,4}円/.test(text));
    assert.ok(!/円（税込）|円\(税込\)/.test(text));
    assert.ok(!/10点|10商品|販売中の10|全10|13点|13商品|販売中の13|全13|商品数/.test(text));
  }
  assert.ok(html.includes('価格・在庫・送料・仕様は、各カードのリンク先で最新の内容を確認できます。'));
  assert.ok(html.includes('SUZURIで最新価格・詳細を見る'));
});

test('LINE stamp section is review-pending only with no image, price or purchase URL', () => {
  const start = html.indexOf('id="line"');
  const end = html.indexOf('id="story"');
  assert.ok(start > 0 && end > start);
  const section = html.slice(start, end);
  assert.ok(section.includes('審査申請中'));
  assert.ok(section.includes('LINE Creators Marketの審査を申請中'));
  assert.ok(!/<img\b/i.test(section));
  assert.ok(!/<a\b/i.test(section));
  assert.ok(!/href=/.test(section));
  assert.ok(!/line\.me|store\.line|lin\.ee/i.test(html));
  assert.ok(!/\d円|円（税込）/.test(section));
});

test('note is one related free article plus profile; paid note is not linked', () => {
  assert.equal(data.config.storyArticleRef, 'note_tools');
  assert.equal(data.config.storyProfileRef, 'note_profile');
  const article = data.catalog[data.config.storyArticleRef];
  const profile = data.catalog[data.config.storyProfileRef];
  assert.equal(article.url, 'https://note.com/yukihikokikuta/n/n44101d4b6e3c');
  assert.equal(profile.url, 'https://note.com/yukihikokikuta');
  assert.equal((html.match(/class="goods-note-card"/g) || []).length, 1);
  assert.ok(html.includes('href="' + article.url + '"'));
  assert.ok(html.includes('href="' + profile.url + '"'));
  const noteUrls = [...new Set([...html.matchAll(/href="(https:\/\/note\.com\/[^"]+)"/g)].map((m) => m[1]))].sort();
  assert.deepEqual(noteUrls, [profile.url, article.url].sort());
  assert.ok(!html.includes('nd41c6c8bb8b9'));
  assert.ok(!html.includes('980円'));
  assert.ok(!html.includes('nfa1537b09d62'));
});

test('reuses profile-catalog canonical references and keeps catalog edits as the single source', () => {
  const catalog = data.catalog;
  assert.equal(catalog[data.config.shopRef].url, 'https://suzuri.jp/yuki_PHZ');
  assert.equal(catalog[data.config.otherLinks[0].ref].url, 'https://dakeapp.com/');
  assert.equal(catalog[data.config.otherLinks[2].ref].url, 'https://shimarisu-fudosan.com/');
  assert.equal(catalog[data.config.otherLinks[3].ref].url, 'https://kokuchijiko.peakheadz.com/');
  const changed = clone();
  changed.catalog.dake.url = 'https://dakeapp.com/updated-fixture/';
  const updated = render(changed, template);
  assert.ok(updated.includes('href="https://dakeapp.com/updated-fixture/"'));
  assert.ok(!updated.includes('href="https://dakeapp.com/"'));
});

test('shimarisu consultation desk is described positively and the boundary is one natural sentence', () => {
  const other = html.slice(html.indexOf('id="other"'), html.indexOf('</main>'));
  assert.ok(other.includes('住まいの相談窓口は、しまりす不動産にあります。'));
  assert.ok(html.includes('このページ自身は販売・決済・不動産相談を受け付けません。'));
  assert.ok(!html.includes('窓口ではありません'));
  assert.ok(!html.includes('個別相談や、勤務先へのご連絡は承っていません'));
  assert.ok(html.includes('告知事項'));
  assert.ok(!html.includes('ゲーム素材'));
  const boundary = html.slice(html.indexOf('class="goods-boundary"'), html.indexOf('</p>', html.indexOf('class="goods-boundary"')));
  assert.equal((boundary.match(/。/g) || []).length, 1);
});

test('canonical consent-gated Market Observer is wired on GOODS with no inline scripts or ads; sitemap and CONNECT entry are updated', () => {
  assert.ok(!/<iframe\b|localStorage|googletagmanager|google-analytics|adsbygoogle/i.test(html));
  assert.equal(data.config.analytics.enabled, true);
  assert.ok(html.includes('data-profile-project="peakheadz_brand"'));
  assert.ok(html.includes('data-mo-cta="suzuri_shop"'));
  assert.equal((html.match(/data-mo-cta="suzuri_/g) || []).length, 14);
  for (const s of ['runtime-package.js', 'market-observer.js', 'consent-banner.js', 'profile-observation.js']) assert.ok(html.includes(s), s);
  assert.ok(html.includes('/assets/css/goods.css'));
  const sitemap = fs.readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.equal((sitemap.match(/https:\/\/peakheadz\.com\/goods\//g) || []).length, 1);
  const connect = fs.readFileSync(new URL('../public/connect.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const goodsLinks = [...connect.matchAll(/<a[^>]+href="\/goods\/"[^>]*>/g)].map((m) => m[0]);
  assert.equal(goodsLinks.length, 1);
  assert.ok(!goodsLinks[0].includes('target='));
  assert.ok(!goodsLinks[0].includes('data-mo-cta'));
  assert.ok(connect.includes('道具と物語のあいだ'));
});

test('unsafe data, static prices, missing assets and unknown refs fail generation', () => {
  const cases = [
    (d) => { d.config.analytics.enabled = 'invalid'; },
    (d) => { d.config.shopRef = 'missing'; },
    (d) => { d.config.products[0].price = 842; },
    (d) => { d.config.products[0].url = 'javascript:alert(1)'; },
    (d) => { d.config.products[0].url = 'https://example.com/not-suzuri'; },
    (d) => { d.config.products[0].image = '/assets/goods/missing.webp'; },
    (d) => { d.config.products[1].url = d.config.products[0].url; },
    (d) => { d.config.otherLinks[0].ref = 'unknown'; },
    (d) => { d.config.products[0].series = 'unknown'; },
  ];
  for (const mutate of cases) {
    const changed = clone();
    mutate(changed);
    assert.throws(() => validate(changed));
  }
  const escaped = clone();
  escaped.config.products[0].title = '<script>fixture</script>';
  const rendered = render(escaped, template);
  assert.ok(rendered.includes('&lt;script&gt;fixture&lt;/script&gt;'));
  assert.ok(!rendered.includes('<script>fixture'));
});
