import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escape } from './generate-connect.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const REF_ID = /^[a-z][a-z0-9_]{1,63}$/;
const PRODUCT_ID = /^[a-z0-9][a-z0-9-]{1,63}$/;

export function loadData() {
  return {
    config: JSON.parse(read('data/goods.json')),
    catalog: JSON.parse(read('data/profile-catalog.json')),
  };
}

function validatePublicUrl(value, label) {
  if (typeof value !== 'string') throw Error(`Missing URL: ${label}`);
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.hash) throw Error(`Unsafe URL: ${label}`);
  if (url.origin === 'https://peakheadz.com' && [...url.searchParams.keys()].some((key) => key.startsWith('utm_'))) {
    throw Error(`Internal UTM is forbidden: ${label}`);
  }
  return url;
}

function catalogRow(catalog, id, label) {
  if (!REF_ID.test(id || '')) throw Error(`Invalid catalog reference: ${label}`);
  const row = catalog[id];
  if (!row || typeof row.name !== 'string' || !row.name || !row.url) throw Error(`Unknown catalog reference: ${id}`);
  validatePublicUrl(row.url, id);
  return row;
}

export function validate({ config, catalog }) {
  if (config.schemaVersion !== 1 || config.canonicalPath !== '/goods/') throw Error('GOODS identity changed');
  if (typeof config.analytics?.enabled !== 'boolean') throw Error('GOODS analytics.enabled must be boolean');
  const shop = catalogRow(catalog, config.shopRef, 'shopRef');
  if (new URL(shop.url).hostname !== 'suzuri.jp' || !new URL(shop.url).pathname.startsWith('/yuki_PHZ')) {
    throw Error('Shop reference must be the existing SUZURI shop');
  }
  const article = catalogRow(catalog, config.storyArticleRef, 'storyArticleRef');
  catalogRow(catalog, config.storyProfileRef, 'storyProfileRef');
  if (new URL(article.url).hostname !== 'note.com') throw Error('Story article must be a note article');
  if (!Array.isArray(config.otherLinks) || !config.otherLinks.length) throw Error('otherLinks is required');
  const refs = new Set();
  for (const item of config.otherLinks) {
    const row = catalogRow(catalog, item.ref, 'otherLinks.ref');
    if (refs.has(item.ref)) throw Error(`Duplicate reference: ${item.ref}`);
    refs.add(item.ref);
    if (!item.label || !item.description) throw Error(`Missing other link copy: ${item.ref}`);
    if (new URL(row.url).origin === 'https://peakheadz.com') throw Error(`Other entry must be an external public link: ${item.ref}`);
  }
  if (!Array.isArray(config.series) || !config.series.length) throw Error('series is required');
  const seriesIds = new Set();
  for (const series of config.series) {
    if (!PRODUCT_ID.test(series.id || '') || seriesIds.has(series.id)) throw Error(`Invalid/duplicate series: ${series.id}`);
    if (!series.name || !series.description) throw Error(`Missing series copy: ${series.id}`);
    if (!/^series-[a-z0-9-]+$/.test(series.className || '')) throw Error(`Invalid series class: ${series.id}`);
    seriesIds.add(series.id);
  }
  if (!Array.isArray(config.products) || !config.products.length) throw Error('products are required');
  const ids = new Set();
  const urls = new Set();
  for (const product of config.products) {
    if (!PRODUCT_ID.test(product.id || '') || ids.has(product.id)) throw Error(`Invalid/duplicate product id: ${product.id}`);
    ids.add(product.id);
    if (!seriesIds.has(product.series)) throw Error(`Unknown product series: ${product.id}`);
    for (const key of ['title', 'type', 'url', 'image', 'alt']) {
      if (typeof product[key] !== 'string' || !product[key].trim()) throw Error(`Missing ${key}: ${product.id}`);
    }
    if ('price' in product || 'priceLabel' in product) throw Error(`Static prices are forbidden; SUZURI is the price source: ${product.id}`);
    const url = validatePublicUrl(product.url, product.id);
    if (url.hostname !== 'suzuri.jp' || !url.pathname.startsWith('/yuki_PHZ/')) throw Error(`Product must link to existing official SUZURI product: ${product.id}`);
    if (urls.has(product.url)) throw Error(`Duplicate product URL: ${product.id}`);
    urls.add(product.url);
    if (!/^\/assets\/goods\/[a-z0-9-]+\.webp$/.test(product.image) || product.image.includes('..')) throw Error(`Unsafe product image path: ${product.id}`);
    if (!fs.existsSync(path.join(root, 'public', product.image))) throw Error(`Product image missing: ${product.id}`);
  }
  return true;
}

function productCard(product) {
  const label = `${product.title}の${product.type}をSUZURIで見る`;
  const ctaId = `suzuri_${product.id.replace(/-/g, "_")}`;
  return `<a class="goods-product-card" href="${escape(product.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label)}" data-mo-cta="${ctaId}" data-mo-cta-group="profile_links"><span class="goods-product-image"><img src="${escape(product.image)}" alt="${escape(product.alt)}" width="500" height="500" loading="lazy" decoding="async"></span><span class="goods-product-body"><span class="goods-product-type">${escape(product.type)}</span><span class="goods-product-title">${escape(product.title)}</span><span class="goods-product-action">SUZURIで最新価格・詳細を見る <span aria-hidden="true">↗</span></span></span></a>`;
}

function seriesBlock(series, products) {
  const cards = products.filter((product) => product.series === series.id).map(productCard).join('\n');
  return `<div class="goods-series ${escape(series.className)}" id="series-${escape(series.id)}"><div class="goods-series-head"><h3>${escape(series.name)}</h3><p>${escape(series.description)}</p></div><div class="goods-grid">\n${cards}\n</div></div>`;
}

export function render(data, template) {
  validate(data);
  const { config, catalog } = data;
  const shop = catalog[config.shopRef];
  const article = catalog[config.storyArticleRef];
  const profile = catalog[config.storyProfileRef];
  const series = config.series.map((item) => seriesBlock(item, config.products)).join('\n');
  const otherLinks = config.otherLinks.map((item) => {
    const row = catalog[item.ref];
    return `<li><a class="goods-other-item" href="${escape(row.url)}" target="_blank" rel="noopener noreferrer"><span class="goods-other-label">${escape(item.label)}</span><span class="goods-other-name">${escape(row.name)}</span><span class="goods-other-desc">${escape(item.description)}</span></a></li>`;
  }).join('\n');
  const fields = {
    SHOP_URL: escape(shop.url),
    SHOP_NAME: escape(shop.name),
    STORY_ARTICLE_URL: escape(article.url),
    STORY_ARTICLE_TITLE: escape(article.name),
    STORY_PROFILE_URL: escape(profile.url),
    SERIES_BLOCKS: series,
    OTHER_LINKS: otherLinks,
  };
  const html = template.replace(/{{([A-Z_]+)}}/g, (_, key) => {
    if (!(key in fields)) throw Error(`Unknown template field: ${key}`);
    return fields[key];
  });
  return html;
}

export function generate() {
  return render(loadData(), read('templates/goods.html'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const html = generate();
  const output = path.join(root, 'public/goods/index.html');
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(output) || read('public/goods/index.html') !== html) throw Error('Run node scripts/generate-goods.mjs');
    console.log('GOODS generated HTML is current.');
  } else {
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, html);
    console.log('Generated public/goods/index.html');
  }
}
