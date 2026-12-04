// End-to-end check: installable manifest, service worker, offline reload, dashboard content.
// Usage: node scripts/e2e-offline.mjs  (after `npm run build`). Needs Chrome (CHROME_PATH or google-chrome).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = new URL('../dist', import.meta.url).pathname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const PREFIX = '/ak/'; // serve under a sub-path to prove the relative base works
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(PREFIX)) { res.writeHead(404).end(); return; }
  p = p.slice(PREFIX.length) || 'index.html';
  try {
    const body = await readFile(join(root, normalize(p).replace(/^(\.\.[/\\])+/, '')));
    res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}${PREFIX}`;

const results = [];
const check = (name, ok, extra = '') => { results.push({ name, ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  ' + extra : ''}`); };

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.setViewport({ width: 390, height: 800 });
  await page.goto(`${url}#/en/ecosystem`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.project-card');
  const cards = await page.$$eval('.project-card', (n) => n.length);
  check('dashboard renders project cards from real data', cards > 40, `cards=${cards}`);
  const manifest = await page.evaluate(async () => (await fetch(document.querySelector('link[rel=manifest]').href)).json());
  check('manifest reachable under sub-path', manifest.display === 'standalone');
  await page.evaluate(() => navigator.serviceWorker.ready);
  const active = await page.evaluate(async () => Boolean((await navigator.serviceWorker.getRegistration())?.active));
  check('service worker active', active);
  await page.reload({ waitUntil: 'networkidle0' }); // second load so the runtime cache fills
  await page.setOfflineMode(true);
  await page.goto(`${url}#/en/status`, { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('main h1', { timeout: 8000 });
  const h1 = await page.$eval('main h1', (n) => n.textContent);
  const body = await page.$eval('main', (n) => n.textContent);
  check('works offline (reload while offline)', /status/i.test(h1ToLower(h1)), `h1=${h1}`);
  check('status page reports offline', /Offline/.test(body));
  await page.setOfflineMode(false);
  await page.goto(`${url}#/en/downloads`, { waitUntil: 'networkidle0' });
  const dl = await page.$eval('main', (n) => n.textContent);
  check('downloads page is honest when no release exists', /No release is published yet/.test(dl));
  await page.goto(`${url}#/ar/ecosystem`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.project-card');
  check('Arabic locale sets rtl', (await page.evaluate(() => document.documentElement.dir)) === 'rtl');
  await page.screenshot({ path: process.env.SHOT ?? '/tmp/e2e-ar.png' });
  check('no uncaught page errors', errors.length === 0, errors.join(' | '));
} finally {
  await browser.close();
  server.close();
}
function h1ToLower(s) { return String(s).toLowerCase(); }
if (results.some((r) => !r.ok)) process.exit(1);
