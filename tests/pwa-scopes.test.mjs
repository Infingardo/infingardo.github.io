import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rootHtml = readFileSync('index.html', 'utf8');
const rootWorker = readFileSync('sw.js', 'utf8');
const dashboardManifest = JSON.parse(readFileSync('dashboard/manifest.json', 'utf8'));
const dashboardHtml = readFileSync('dashboard/index.html', 'utf8');
const dashboardWorker = readFileSync('dashboard/sw.js', 'utf8');
const enigmisticaManifest = JSON.parse(readFileSync('../Enigmistica/manifest.json', 'utf8'));
const sinonimiManifest = JSON.parse(readFileSync('../sinonimi-dizionario/manifest.json', 'utf8'));

assert.match(rootHtml, /<noscript><meta http-equiv="refresh" content="0; url=\/dashboard\/"><\/noscript>/);
assert.doesNotMatch(rootHtml, /rel="manifest"/);
assert.doesNotMatch(rootHtml, /serviceWorker\.register/);
assert.match(rootHtml, /registration\.scope === `\$\{location\.origin\}\//);
assert.match(rootWorker, /key\.startsWith\('dashboard-'\)/);
assert.equal(dashboardManifest.id, '/dashboard/');
assert.equal(dashboardManifest.start_url, '/dashboard/');
assert.equal(dashboardManifest.scope, '/dashboard/');
assert.match(dashboardHtml, /href="\.\/manifest\.json"/);
// Nessun framework né risorse esterne: solo file locali con percorso relativo.
assert.doesNotMatch(dashboardHtml, /react|babel|tailwind/i);
assert.doesNotMatch(dashboardHtml, /(src|href)=.(https?:)?\/\//);
assert.match(dashboardHtml, /src=.\.\/apps\.js./);
assert.match(dashboardHtml, /src=.\.\/app\.js./);
assert.match(dashboardHtml, /serviceWorker\.register\('\.\/sw\.js'\)/);
assert.match(dashboardWorker, /const CACHE = 'pwa-dashboard-v2';/);
assert.equal(enigmisticaManifest.scope, './');
assert.equal(sinonimiManifest.scope, './');

// Elenco app: URL unici, assoluti su questo sito, categorie note, campi presenti.
const { apps, cats, hue } = (await import('../dashboard/apps.js')).default;
const urls = new Set();
for (const a of apps) {
  assert.ok(a.name && a.description && a.sub && a.url, `campi mancanti: ${JSON.stringify(a)}`);
  assert.ok(cats.includes(a.cat), `categoria sconosciuta: ${a.name}`);
  assert.match(a.url, /^https:\/\/infingardo\.github\.io\/[^/]+\//, `URL non valido: ${a.url}`);
  assert.ok(!urls.has(a.url), `URL duplicato: ${a.url}`);
  assert.ok(a.sub in hue, `tinta mancante per ${a.sub}`);
  urls.add(a.url);
}
for (const f of ['./apps.js', './app.js', './index.html', './manifest.json']) assert.ok(dashboardWorker.includes(`'${f}'`), `non precaricato: ${f}`);
assert.doesNotMatch(dashboardWorker, /\/lib\//);

console.log('PWA scope configuration checks passed');
