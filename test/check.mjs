// Checks the finished site in dist/. Run with: npm test
// Netlify runs this before publishing, so a failure here keeps the change off the live website.
import fs from 'node:fs';
import { SITE, LEADERS } from '../content.mjs';
import { FORMS } from '../src/forms.mjs';
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const names = fs.readdirSync('dist').filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(names.map((f) => [f === 'index.html' ? '/' : `/${f.slice(0, -5)}`, fs.readFileSync(`dist/${f}`, 'utf8')]));
const all = Object.values(html).join('\n');
const words = (h) => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');

/* pages, links and wording */
for (const p of ['/', '/about', '/services', '/industries', '/workforce-solutions', '/careers', '/business-partners', '/contact', '/privacy', '/terms', '/disclaimer', '/404']) ok(html[p], `page ${p} is missing`);
const numbers = SITE.phones.map(([, d]) => d);
for (const [p, h] of Object.entries(html)) {
  ok((h.match(/<h1/g) || []).length === 1, `${p} needs exactly one main heading`);
  ok(/<title>.{10,75}<\/title>/.test(h), `${p} title must be 10 to 75 characters`);
  ok(/<meta name="description" content="[^"]{10,175}"/.test(h), `${p} description must be 10 to 175 characters`);
  ok(!/href="#"|lorem|\{\{|undefined|\[object/i.test(h), `${p} has placeholder text or a dead link`);
  ok(!/<img(?![^>]*\balt=)/.test(h), `${p} has a photo without a description (alt)`);
  for (const [, href] of h.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) { if (/wa\.me|tel:/.test(href)) ok(numbers.some((d) => href.includes(d)), `${p} uses a phone number that is not in content.mjs: ${href}`); continue; }
    const u = new URL(href.replaceAll('&amp;', '&'), 'http://site' + p), to = html[u.pathname];
    if (to) { if (u.hash) ok(to.includes(`id="${u.hash.slice(1)}"`), `${p} links to a missing section ${href}`); }
    else ok(fs.existsSync(`dist${u.pathname}`), `${p} links to a missing page ${href}`);
  }
  for (const [, src] of h.matchAll(/src="(\/[^"]+)"/g)) ok(fs.existsSync(`dist${src}`), `${p} uses a missing file ${src}`);
  const text = words(h);
  ok(!/[A-Za-z]-[A-Za-z]|[–—]/.test(text), `${p} has a hyphen or dash, rewrite it: ${text.match(/\S*[A-Za-z]-[A-Za-z]\S*|.{9}[–—].{0,9}/)?.[0]}`);
  ok(!/\b[1-9]\d{2} ?\d{3}\b/.test(text), `${p} shows a PIN code. Only "${SITE.place}" may appear as the address`);
}

/* photos: each main spot has its own */
const photos = (h) => [...h.matchAll(/<img class="[^"]*" src="([^"?]+)/g)].map((m) => m[1]);
const hero = photos(html['/']).slice(0, 4);
for (const [p, h] of Object.entries(html)) {
  const l = photos(p === '/' ? h.replace(/<div class="rise">[\s\S]*?<\/section>/, '') : h);
  ok(!l.some((i) => hero.includes(i)), `${p} repeats a home page hero photo`);
  if (p !== '/') ok(new Set(l).size === l.length, `${p} uses the same photo twice`);
}
const remote = [...new Set([...all.matchAll(/images\.unsplash\.com\/(photo-[\w-]+)/g)].map((m) => m[1]))];
const seen = await Promise.all(remote.map((i) => fetch(`https://images.unsplash.com/${i}?w=40`, { signal: AbortSignal.timeout(15000) }).then((r) => r.status, () => 0)));
remote.forEach((i, k) => ok(seen[k] !== 404, `photo no longer exists: ${i}`));
if (seen.some((s) => s !== 200)) console.log('Note: some photos could not be checked, probably because there is no internet access here.');

/* contact details */
ok(html['/'].includes(`mailto:${SITE.email}`), 'home page is missing the contact email');
for (const [who, , mail] of LEADERS) ok(html['/about'].includes(`mailto:${mail}`), `${who} is missing an email on the About page`);

/* design system */
const css = fs.readFileSync('assets/style.css', 'utf8');
const sizes = { 12: 16, 14: 20, 16: 24, 18: 28, 20: 28, 24: 32, 30: 36, 36: 40, 48: 48, 60: 60 };
for (const [, s, l] of css.matchAll(/font-size:(\d+)px;line-height:(\d+)px/g)) ok(sizes[s] === +l, `text size ${s}/${l} is not in the design system`);
ok((css.match(/linear-gradient/g) || []).length === 1, 'only the main heading may use a gradient');
ok(!/italic|font-weight:900 |ease-in-out|[^-]linear[^-]/.test(css), 'no italics or default animation curves');

/* forms: without these attributes Netlify silently stops receiving entries */
for (const [key, F] of Object.entries(FORMS)) {
  const found = all.match(new RegExp(`<form class="form" data-form="${key}"[\\s\\S]*?</form>`, 'g')) || [];
  ok(found.length === 1, `the ${key} form must appear exactly once`);
  const h = found[0] || '';
  for (const s of [`name="${key}"`, 'data-netlify="true"', 'netlify-honeypot="website"', 'name="website"', `name="form-name" value="${key}"`, 'name="subject"', 'method="post"', 'name="consent"']) ok(h.includes(s), `the ${key} form lost ${s}`);
  for (const f of F.fields) ok(h.includes(`name="${f.n}"`), `the ${key} form lost the field ${f.n}`);
}
ok(/Content-Security-Policy/.test(fs.readFileSync('dist/_headers', 'utf8')), 'security headers are missing');
console.log(`${n - bad} of ${n} checks passed`);
process.exit(bad ? 1 : 0);
