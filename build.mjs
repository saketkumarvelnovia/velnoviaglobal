import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import indiaMap from '@svg-maps/india';
import { SITE, NAV, LEADERS, HERO, SERVICES, INDUSTRIES, BENEFITS, STEPS, FLOW, CAPABILITIES, COMPLIANCE, WHY, FAQ, LEGAL } from './content.mjs';
import { FORMS } from './src/forms.mjs';

const OUT = 'dist';
fs.mkdirSync(OUT, { recursive: true });
// Empty the folder rather than replacing it, so a running dev server keeps watching it.
for (const f of fs.readdirSync(OUT)) fs.rmSync(`${OUT}/${f}`, { recursive: true });

fs.cpSync('assets', OUT, { recursive: true });
fs.copyFileSync('src/forms.mjs', `${OUT}/forms.mjs`);
fs.copyFileSync('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', `${OUT}/geist.woff2`);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
const icon = (n) => fs.readFileSync(`node_modules/@phosphor-icons/core/assets/regular/${n}.svg`, 'utf8').replace('<svg ', '<svg class="ic" aria-hidden="true" ');
const pic = (id, w, h, alt, { eager = false, sizes = '(max-width:799px) calc(100vw - 32px), 50vw', cls = '' } = {}) => {
  // A path such as photos/team.jpg is a file in assets/. Anything else is an Unsplash photo id.
  if (/\.(jpe?g|png|webp)$/i.test(id)) return `<img class="${cls}" src="/${id}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const u = (k) => `https://images.unsplash.com/${id}?auto=format&amp;fit=crop&amp;crop=faces,entropy&amp;q=60&amp;w=${Math.round(w * k)}&amp;h=${Math.round(h * k)}`;
  return `<img class="${cls}" src="${u(1)}" srcset="${[0.35, 0.5, 0.75, 1, 1.3, 1.6].map((k) => `${u(k)} ${Math.round(w * k)}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

// The official logo, cut from the client's visiting card. Never redraw or recolour it, and keep it on white.
const logo = (file, w, h, alt) => `<a class="logo" href="/" aria-label="Velnovia Global home"><img src="/${file}" width="${w}" height="${h}" alt="${alt}"></a>`;
const LOGO = logo('logo.webp', 602, 109, 'Velnovia');
const LOGO_FULL = logo('logo-full.webp', 629, 154, 'Velnovia Global Private Limited');
// Decoration taken from the same card: the V with its dot, and the angled corner.
const V = '<svg class="vmark" viewBox="0 0 402 368" aria-hidden="true"><path d="M1 47h106l93 151 91-150h111L200 368z"/><circle cx="365" cy="24" r="24"/></svg>';
const CORNER = '<svg class="corner" viewBox="0 0 380 290" preserveAspectRatio="xMaxYMin meet" aria-hidden="true"><path class="c1" d="M100 0h280v290z"/><path class="c2" d="M0 0h84l122 153 160 130-142-130h-60z"/></svg>';

const btn = (href, label, cls = '') => `<a class="btn button-md ${cls}" href="${href}">${label}</a>`;
const more = (href, label) => `<a class="more button-md" href="${href}">${label}${icon('arrow-right')}</a>`;
const wa = (n) => `https://wa.me/${n}?text=${encodeURIComponent('Hello Velnovia Global, I would like to discuss a workforce requirement.')}`;
const apply = (n) => `https://wa.me/${n}?text=${encodeURIComponent('Hello Velnovia Global, I want to apply for a job.\nName: \nCity: \nJob role: \nExperience: ')}`;
const REQUEST = '/business-partners#enquiry';

/* India as a field of dots, computed from the state outlines */
function indiaDots() {
  const polys = indiaMap.locations.flatMap((l) => {
    const tok = l.path.match(/[a-zA-Z]|-?[\d.]+(?:e-?\d+)?/g);
    const rings = []; let ring, x = 0, y = 0, sx = 0, sy = 0, cmd, i = 0;
    while (i < tok.length) {
      if (/^[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
      if (cmd === 'z' || cmd === 'Z') { x = sx; y = sy; continue; }
      const rel = cmd === cmd.toLowerCase(), c = cmd.toLowerCase();
      if (!'mlhv'.includes(c)) throw new Error(`map command ${cmd}`);
      const a = +tok[i++];
      if (c === 'h') x = rel ? x + a : a;
      else if (c === 'v') y = rel ? y + a : a;
      else { const b = +tok[i++]; x = rel ? x + a : a; y = rel ? y + b : b; }
      if (c === 'm') { ring = []; rings.push(ring); sx = x; sy = y; cmd = rel ? 'l' : 'L'; }
      ring.push([x, y]);
    }
    return [{ id: l.id, rings }];
  });
  const inside = (px, py, rings) => {
    let hit = false;
    for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [ax, ay] = r[i], [bx, by] = r[j];
      if (ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) hit = !hit;
    }
    return hit;
  };
  let d = '', count = 0;
  for (let y = 5, k = 0; y < 696; y += 9, k++) for (let x = 5 + (k % 2) * 5; x < 612; x += 10) if (polys.some((s) => inside(x, y, s.rings))) { d += `M${x} ${y}h0`; count++; }
  const [bx, by] = [199, 556];
  if (!inside(bx, by, polys.find((s) => s.id === 'ka').rings)) throw new Error('Bengaluru marker is outside Karnataka');
  return { d, count, bx, by };
}
const dots = indiaDots();
const MAP = `<svg class="map" viewBox="0 0 612 696" role="img" aria-label="Map of India drawn in dots, with Bengaluru marked"><path d="${dots.d}"/><circle class="pulse" cx="${dots.bx}" cy="${dots.by}" r="9"/><circle class="pin" cx="${dots.bx}" cy="${dots.by}" r="9"/><text x="${dots.bx + 18}" y="${dots.by + 7}">Bengaluru</text></svg>`;

/* Forms */
const field = (key, f) => {
  const id = `${key}-${f.n}`;
  const base = `id="${id}" name="${f.n}" ${f.req ? 'required' : ''} aria-describedby="${id}-e"${f.auto ? ` autocomplete="${f.auto}"` : ''}`;
  const control = f.t === 'select' ? `<select ${base}><option value="">Choose</option>${f.opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`
    : f.t === 'textarea' ? `<textarea ${base} rows="4" maxlength="3000"></textarea>`
    : f.t === 'file' ? `<input type="file" accept=".pdf,.doc,.docx" ${base}>`
    : `<input type="${f.t || 'text'}" ${f.t === 'number' ? 'min="1" inputmode="numeric"' : 'maxlength="160"'} ${base}>`;
  return `<div class="field${['textarea', 'file'].includes(f.t) ? ' wide' : ''}"><label class="title-4" for="${id}">${f.l}${f.req ? '' : ' <span>(optional)</span>'}</label>${control}${f.hint ? `<p class="caption-5 hint">${f.hint}</p>` : ''}<p class="err caption-4" id="${id}-e"></p></div>`;
};
const form = (key) => {
  const F = FORMS[key];
  return `<form class="form" data-form="${key}" name="${key}" action="/" data-netlify="true" netlify-honeypot="website" method="post" enctype="multipart/form-data" novalidate aria-label="${F.label}"><input type="hidden" name="form-name" value="${key}"><input type="hidden" name="subject" data-remove-prefix value="${F.label} from the website (%{submissionId})">
<div class="fields">${F.fields.map((f) => field(key, f)).join('')}</div>
<div class="trap" aria-hidden="true"><label for="${key}-website">Leave this empty</label><input id="${key}-website" name="website" tabindex="-1" autocomplete="off"></div>
<div class="field consent"><label class="body-6" for="${key}-consent"><input type="checkbox" id="${key}-consent" name="consent" value="yes" required aria-describedby="${key}-consent-e"><span>I agree that Velnovia Global may use these details to contact me, as described in the <a href="/privacy">privacy policy</a>.</span></label><p class="err caption-4" id="${key}-consent-e"></p></div>
<p class="form-err body-5" role="alert"></p>
<button class="btn button-md" type="submit">${F.button}</button>
<noscript><p class="body-6">This form needs JavaScript. Please call or email us instead.</p></noscript></form>`;
};

/* Shared sections */
const cta = (h = 'Tell us who you need and where', s = 'Share the roles, headcount and location. You approve every profile before anyone is deployed.', b = btn(REQUEST, 'Request manpower')) =>
  `<section class="cta">${V}<div class="wrap rv"><h2 class="heading-2">${h}</h2><div><p class="title-2">${s}</p>${b}</div></div></section>`;
const pageHead = (h, s, extra = '') => `<div class="pband">${CORNER}<section class="phead wrap"><h1 class="heading-1 grad">${h}</h1><p class="title-2 sub">${s}</p>${extra}</section></div>`;
const contactCards = `<ul class="phones">${SITE.phones.map(([d, n]) => `<li><span class="heading-6">${d}</span><span class="row"><a class="btn button-md" href="tel:+${n}">${icon('phone')}Call now</a><a class="btn ghost button-md" href="${wa(n)}" target="_blank" rel="noopener">${icon('whatsapp-logo')}WhatsApp us</a></span></li>`).join('')}</ul>`;

const pages = {};
const page = (slugName, o) => { pages[slugName] = o; };

page('index', {
  title: 'Manpower outsourcing and staffing across India | Velnovia Global',
  desc: 'Velnovia Global supplies, onboards and manages warehouse, retail, logistics and support staff for businesses across India. Request manpower today.',
  ld: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  body: `
<section class="hero"><div class="hero-copy">
<h1 class="heading-1 grad">Building the workforce <br>behind every <br>successful business.</h1>
<p class="title-2 sub">Velnovia Global supplies, onboards and manages warehouse, retail, logistics and support staff for businesses across India.</p>
${btn(REQUEST, 'Request manpower')}
<p class="proof body-5">${icon('user-circle-check')}You approve every profile before anyone is deployed.</p>
<p class="quiet">${more('/business-partners', 'Become a business partner')}${more('/services', 'Explore our services')}</p></div>
<div class="rise">${V}${HERO.map(([l, img, alt], k) => `<figure class="r${k}">${pic(img, 400, 900, alt, { eager: true, sizes: '(max-width:1023px) 25vw, 13vw' })}<figcaption class="caption-4">${l}</figcaption></figure>`).join('')}</div></section>

<section class="wrap"><div class="planner rv">
<form class="plan" action="/business-partners" aria-label="Plan your workforce">
<h2 class="heading-3">Plan your team in ten seconds</h2>
<fieldset><legend class="title-4">Who do you need?</legend><div class="chips">${[['Warehouse associates', 1], ['Pickers and packers', 1], ['Dark store staff', 2], ['Delivery riders', 3], ['Retail associates', 4], ['Facility staff', 5]].map(([r, s], i) => `<label class="button-sm"><input type="radio" name="role" value="${r}" data-service="${esc(FORMS.enquiry.fields.find((f) => f.n === 'service').opts[s])}" ${i ? '' : 'checked'}><span>${r}</span></label>`).join('')}</div></fieldset>
<label class="title-4" for="plan-n">How many people?</label><input id="plan-n" name="headcount" type="range" min="5" max="400" step="5" value="120">
<label class="title-4" for="plan-loc">Where?</label><input id="plan-loc" name="location" type="text" maxlength="80" placeholder="City or area" autocomplete="off">
<button class="btn gold button-md" type="submit">Request this team</button></form>
<div class="crowd"><p class="heading-5" aria-live="polite"><output id="plan-out" for="plan-n plan-loc">120 warehouse associates</output></p><div id="dots" aria-hidden="true"></div><p class="caption-2">Each dot is one person. The red dot is the coordination that comes with them.</p></div>
</div></section>

<section class="wrap split pad"><h2 class="heading-2 rv">Hiring at volume is a second job</h2><div class="rv"><p class="title-2">Every new site and every busy season brings the same work: finding people, checking documents, tracking attendance and filling the gaps when someone leaves.</p><p class="body-3 mute">Velnovia Global takes on that work. We connect businesses with reliable and capable people, manage the recruitment process, coordinate onboarding and keep supporting the workforce after it is deployed. Your managers get back to running the operation.</p>${more('/about', 'About Velnovia Global')}</div></section>

<section class="wrap benefits">${pic('photo-1741591648255-521291e87d37', 700, 860, 'Smiling worker in a blue uniform on a busy production floor', { cls: 'rv' })}<div><h2 class="heading-3 rv">What changes when we staff it</h2><ul>${BENEFITS.map(([i, t, d]) => `<li class="rv">${icon(i)}<div><h3 class="heading-6">${t}</h3><p class="body-3 mute">${d}</p></div></li>`).join('')}</ul></div></section>

<section class="tint"><div class="wrap pad"><div class="shead rv"><h2 class="heading-2">Seven ways we staff your business</h2>${more('/services', 'See every service')}</div>
<div class="svc"><ul>${SERVICES.map((s, i) => `<li><a href="/services#${s.id}" data-i="${i}">${pic(s.img, 480, 360, '', { cls: 'cardpic', sizes: '80vw' })}${icon(s.icon)}<span><b class="heading-6">${s.t}</b><span class="body-6 mute">${s.s}</span></span>${icon('arrow-right')}</a></li>`).join('')}</ul><div class="stack" aria-hidden="true">${SERVICES.map((s, i) => pic(s.img, 640, 760, '', { cls: i ? '' : 'on', sizes: '(max-width:1023px) 1px, 40vw' })).join('')}</div></div></div></section>

<section class="wrap tagline"><p class="heading-1" data-words>People power businesses. We help you find the right people.</p></section>

<section class="wrap pad"><div class="shead rv"><h2 class="heading-2">How it works</h2>${more('/workforce-solutions', 'See the full process')}</div><ol class="three">${[['clipboard-text', 'Share your requirement', 'Tell us the job roles, headcount, location and joining date. We turn it into a recruitment and deployment plan.'], ['user-circle-check', 'Approve the people', 'We source, screen and collect documents, then share suitable profiles. You decide who joins.'], ['headset', 'We deploy and stay involved', 'Approved employees report to your site. We coordinate attendance, payroll, replacements and support.']].map(([i, t, d]) => `<li class="rv">${icon(i)}<h3 class="heading-5">${t}</h3><p class="body-3 mute">${d}</p></li>`).join('')}</ol></section>

<section class="wrap pad0"><div class="shead rv"><h2 class="heading-2">Workforce solutions across multiple industries</h2>${more('/industries', 'See all industries')}</div><ul class="inds">${INDUSTRIES.map(([i, t]) => `<li class="rv"><a href="/industries#${slug(t)}">${icon(i)}<span class="title-1">${t}</span></a></li>`).join('')}</ul></section>

<section class="navy"><div class="wrap mapband"><div class="rv"><h2 class="heading-2">Workforce solutions across India</h2><p class="title-2">With a Pan India business approach and a scalable recruitment network, Velnovia Global supports organizations with workforce sourcing, recruitment and deployment across the country.</p><p class="body-3">Coordinated from Bengaluru, Karnataka.</p>${btn(REQUEST, 'Request manpower', 'gold')}</div>${MAP}</div></section>

<section class="wrap split pad"><h2 class="heading-2 rv">Trusted business relationships across India</h2><div class="rv"><p class="title-2">We believe in building strong, transparent and long term business relationships.</p><p class="body-3 mute">Velnovia Global works with business organizations across India to support their recruitment, staffing and workforce requirements. We keep those relationships confidential, so you will not find client names on this website.</p><p class="title-1">Looking for a reliable workforce partner?</p>${more(REQUEST, 'Discuss your requirements')}</div></section>

<section class="wrap split pad0" id="faq"><h2 class="heading-2 rv">Questions buyers ask us</h2><div class="faq rv">${FAQ.map(([q, a]) => `<details><summary class="title-1">${q}${icon('caret-down')}</summary><p class="body-3 mute">${a}</p></details>`).join('')}</div></section>
${cta()}` });

page('about', {
  title: 'About Velnovia Global | Workforce partner in Bengaluru, India', desc: 'Velnovia Global Private Limited is an India based workforce solutions and manpower management company. Meet the leadership and see how we work.',
  body: `${pageHead('About Velnovia Global', 'Your workforce. Our responsibility. Shared growth.')}
<section class="wrap">${pic('photo-1741591648799-0c2f76236793', 1240, 560, 'A team of workers in blue uniforms across a large production floor', { eager: true, cls: 'wideimg', sizes: '100vw' })}</section>
<section class="wrap split pad"><h2 class="heading-2 rv">People are the foundation of every successful business</h2><div class="rv"><p class="title-2">Velnovia Global Private Limited is an India based workforce solutions and manpower management company focused on connecting businesses with reliable and capable human resources.</p><p class="body-3 mute">We specialize in manpower outsourcing, bulk recruitment, warehouse staffing, ecommerce workforce solutions, quick commerce staffing, retail manpower, logistics support and recruitment services.</p><p class="body-3 mute">Our business model focuses on understanding client requirements, identifying suitable candidates, managing recruitment processes, coordinating employee onboarding and supporting workforce operations.</p><p class="body-3 mute">Through our recruitment network, operational capabilities and client focused approach, we aim to provide dependable workforce solutions to organizations across India.</p></div></section>
<section class="navy vband">${V}<div class="wrap vm pad"><div class="rv"><h2 class="title-2">Our vision</h2><p class="heading-4">To become a trusted and preferred workforce solutions partner for businesses across India.</p></div><div class="rv"><h2 class="title-2">Our mission</h2><p class="heading-4">To simplify workforce management by providing reliable recruitment, scalable manpower solutions and professional operational support.</p></div></div></section>
<section class="wrap pad" id="leadership"><h2 class="heading-2 rv">Leadership</h2><ul class="lead">${LEADERS.map(([n, r, m]) => `<li class="rv"><h3 class="heading-3">${n}</h3><p class="title-2">${r}</p><p class="body-6 mute">Velnovia Global Private Limited</p><a class="lead-mail body-6" href="mailto:${m}">${icon('envelope-simple')}<span>${m.replace('@', '@<wbr>')}</span></a></li>`).join('')}</ul></section>
<section class="tint"><div class="wrap split pad"><h2 class="heading-2 rv">Why choose Velnovia Global?</h2><ul class="why">${WHY.map(([t, d]) => `<li class="rv">${icon('check')}<div><h3 class="title-1">${t}</h3><p class="body-6 mute">${d}</p></div></li>`).join('')}</ul></div></section>${cta()}` });

page('services', {
  title: 'Manpower, warehouse and retail staffing services | Velnovia Global', desc: 'Seven staffing services: manpower outsourcing, warehouse, ecommerce and quick commerce, logistics, retail, facility manpower, recruitment and HR.',
  ld: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: s.t, description: s.d, areaServed: 'India', provider: { '@type': 'Organization', name: SITE.name } } })) },
  body: `${pageHead('The right people <br>for every part of the job', 'Seven services, one coordinating team. Choose a single role or hand over a whole site.', `<nav class="jump" aria-label="Services on this page">${SERVICES.map((s) => `<a class="button-sm" href="#${s.id}">${s.t}</a>`).join('')}</nav>`)}
${SERVICES.map((s, i) => `<section class="wrap service${i % 2 ? ' flip' : ''}" id="${s.id}">${pic(s.img, 640, 640, s.alt, { cls: 'rv', eager: !i })}<div class="rv">${icon(s.icon)}<h2 class="heading-3">${s.t}</h2><p class="body-3 mute">${s.d}</p><ul class="ticks">${s.items.map((x) => `<li class="body-5">${icon('check')}${x}</li>`).join('')}</ul>${more(`/business-partners?service=${encodeURIComponent(FORMS.enquiry.fields.find((f) => f.n === 'service').opts[i])}#enquiry`, 'Request this service')}</div></section>`).join('')}${cta('Need more than one of these?', 'Most sites do. Send one requirement covering every role and we will plan it together.')}` });

page('industries', {
  title: 'Industries we staff across India | Velnovia Global', desc: 'Workforce solutions for ecommerce, quick commerce, warehousing, logistics, retail, manufacturing, facility management and corporate services in India.',
  body: `${pageHead('Workforce solutions across multiple industries', 'Different floors need different people. Here is who we supply for each.')}
<section class="wrap"><ul class="indcards">${INDUSTRIES.map(([i, t, d, im, alt], k) => `<li class="rv" id="${slug(t)}">${pic(im, 600, 420, alt, { eager: k < 2 })}<div>${icon(i)}<div><h2 class="heading-5">${t}</h2><p class="body-3 mute">${d}</p></div></div></li>`).join('')}</ul></section>${cta('Your industry, your job profile', 'Tell us how your site runs and we will look for people who fit it.')}` });

page('workforce-solutions', {
  title: 'Workforce management, payroll and onboarding support | Velnovia Global', desc: 'From bulk hiring and KYC coordination to attendance, payroll and replacements. See the eight step process Velnovia Global follows for every client.',
  body: `${pageHead('Complete workforce management solutions', 'Hiring is the start. We also coordinate the records, attendance, payroll and support that keep a team in place.')}
<section class="wrap caps">${CAPABILITIES.map(([t, i, list]) => `<div class="rv"><h2 class="heading-4">${icon(i)}${t}</h2><dl>${list.map(([a, b]) => `<dt class="title-3">${a}</dt><dd class="body-6 mute">${b}</dd>`).join('')}</dl></div>`).join('')}</section>
<section class="navy"><div class="wrap pad"><h2 class="heading-2 rv">From requirement to ongoing support</h2><ol class="flow">${FLOW.map((f) => `<li class="title-2 rv">${f}</li>`).join('')}</ol></div></section>
<section class="wrap split pad" id="process"><div class="rv stick"><h2 class="heading-2">Eight steps, and you always know which one you are on</h2>${more(REQUEST, 'Start with step one')}</div><ol class="steps">${STEPS.map(([t, d]) => `<li class="rv"><h3 class="heading-5">${t}</h3><p class="body-3 mute">${d}</p></li>`).join('')}</ol></section>
<section class="tint" id="compliance"><div class="wrap split pad"><div class="rv"><h2 class="heading-2">Responsible workforce management</h2><p class="body-3 mute">We coordinate documentation, payroll and statutory processes wherever they apply to your engagement. Responsibilities are agreed in writing before deployment.</p></div><ul class="ticks">${COMPLIANCE.map((c) => `<li class="title-3 rv">${icon('check')}${c}</li>`).join('')}</ul></div></section>${cta()}` });

page('careers', {
  title: 'Careers and job applications | Velnovia Global', desc: 'Apply for warehouse, retail, delivery, facility and office roles through Velnovia Global. Apply in a minute, on the website or on WhatsApp, with or without a resume.',
  body: `${pageHead('Build your career with Velnovia Global', 'We connect talented individuals with employment opportunities across multiple industries and workforce categories.', `<p class="row">${btn('#apply', 'Apply for a job')}<a class="btn ghost button-md" href="${apply(SITE.phones[0][1])}" target="_blank" rel="noopener">${icon('whatsapp-logo')}Apply on WhatsApp</a></p>`)}
<section class="wrap formrow" id="apply"><div class="stick"><h2 class="heading-3">Apply for a job</h2><p class="body-3 mute">Five quick answers are enough. A resume and an email address help, but you can apply without them.</p><ul class="ticks"><li class="body-5">${icon('check')}Your resume is never shown on this website</li><li class="body-5">${icon('check')}Freshers are welcome to apply</li><li class="body-5">${icon('check')}You can ask us to delete your details</li></ul><h3 class="title-3">No time for a form?</h3><p class="body-3 mute">Send your name, city, job role and experience on WhatsApp.</p><p class="row">${SITE.phones.map(([d, n]) => `<a class="btn ghost button-md" href="${apply(n)}" target="_blank" rel="noopener">${icon('whatsapp-logo')}${d}</a>`).join('')}</p></div>${form('application')}</section>
<section class="tint" id="recruiter"><div class="wrap formrow pad"><div class="stick"><h2 class="heading-3">Register as a recruiter</h2><p class="body-3 mute">Do you source candidates? Tell us your specialization and the categories you cover, and we will talk about working together.</p></div>${form('recruiter')}</div></section>` });

page('business-partners', {
  title: 'Request manpower or partner with us | Velnovia Global', desc: 'Send your manpower requirement to Velnovia Global, or join us as a recruitment partner. Outsourcing, staffing and recruitment across India.',
  body: `${pageHead('Let’s build a stronger workforce together', 'Partner with Velnovia Global for reliable manpower outsourcing, staffing, recruitment and workforce management solutions.')}
<section class="wrap formrow" id="enquiry"><div class="stick"><h2 class="heading-3">Request manpower</h2><p class="body-3 mute">The more you tell us about the role and location, the more useful our first call will be.</p><h3 class="title-3">What happens next</h3><ol class="nums body-6"><li>We call or email to go through your requirement.</li><li>We prepare a recruitment and deployment plan.</li><li>You review profiles and approve who joins.</li></ol><p class="body-5">Prefer to talk? ${SITE.phones.map(([d, n]) => `<a href="tel:+${n}">${d}</a>`).join(' or ')}</p></div>${form('enquiry')}</section>
<section class="navy" id="recruitment-partner"><div class="wrap split pad"><h2 class="heading-2 rv">Become our recruitment partner</h2><div class="rv"><p class="title-2">Recruitment agencies, independent recruiters and sourcing partners: work with us on requirements across India.</p><ul class="ticks">${['Share candidates for live requirements', 'Work in the categories you know best', 'Coordinate directly with our team'].map((x) => `<li class="body-3">${icon('check')}${x}</li>`).join('')}</ul>${btn('/careers#recruiter', 'Register as a partner', 'gold')}</div></div></section>` });

page('contact', {
  title: 'Contact Velnovia Global | Call, WhatsApp or email', desc: `Call or WhatsApp Velnovia Global on ${SITE.phones.map(([d]) => d).join(' or ')}, email ${SITE.email}, or request a callback.`,
  body: `${pageHead('Talk to our team', 'Call, message or write to us. Both numbers take calls and WhatsApp.')}
<section class="wrap contact">${contactCards}<div class="where"><p class="body-3">${icon('envelope-simple')}<a href="mailto:${SITE.email}">${SITE.email}</a></p><p class="body-3">${icon('map-pin')}<span>${SITE.name}<br>${SITE.place}</span></p><p class="row"><a class="btn ghost button-md" href="mailto:${SITE.email}">Send an email</a><a class="btn ghost button-md" href="/contact?topic=Request%20a%20callback#message">Request a callback</a></p></div></section>
<section class="tint" id="message"><div class="wrap formrow pad"><div class="stick"><h2 class="heading-3">Send a message</h2><p class="body-3 mute">Hiring for your business? The <a href="${REQUEST}">business enquiry form</a> gets you a faster answer because it covers roles, headcount and location.</p></div>${form('contact')}</div></section>` });

for (const [k, [t, s, secs]] of Object.entries(LEGAL)) page(k, { title: `${t} | Velnovia Global`, desc: `${s} Read the ${t.toLowerCase()} of Velnovia Global Private Limited.`, body: `${pageHead(t, s)}<article class="wrap legal">${secs.map(([h, b]) => `<h2 class="heading-5">${h}</h2><p class="body-3">${b}</p>`).join('')}</article>` });
page('404', { title: 'Page not found | Velnovia Global', desc: 'This page does not exist.', noindex: true, body: pageHead('This page is not on the roster', 'The link may be old or mistyped. The rest of the website is right here.', `<p>${btn('/', 'Go to the home page')}</p>`) });

// Inline so it costs no request. The security policy allows exactly this script by its hash.
const BOOT = "document.documentElement.classList.add('js')";
const BOOT_HASH = createHash('sha256').update(BOOT).digest('base64');
const ORG = { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo.png`, email: SITE.email, areaServed: 'India', address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' }, contactPoint: SITE.phones.map(([, n]) => ({ '@type': 'ContactPoint', telephone: `+${n}`, contactType: 'sales', areaServed: 'IN' })) };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const layout = (key, o) => {
  const url = key === 'index' ? '/' : `/${key}`;
  const nav = NAV.map(([h, l]) => `<a class="title-4" href="${h}"${h === url ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc)}">
${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE.url}${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="Velnovia Global"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${SITE.url}${url}"><meta property="og:image" content="${SITE.url}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a1f44"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/geist.woff2" as="font" type="font/woff2" crossorigin><link rel="preconnect" href="https://images.unsplash.com"><link rel="stylesheet" href="/style.css"><script>${BOOT}</script><link rel="modulepreload" href="/forms.mjs"><script type="module" src="/app.js"></script>
${o.noindex ? '' : ld(ORG)}${o.ld ? ld(o.ld) : ''}</head><body>
<a class="skip button-sm" href="#main">Skip to content</a>
<aside class="util caption-4" aria-label="Phone and email"><span>${SITE.phones.map(([d, n]) => `<a href="tel:+${n}">${d}</a>`).join('')}</span><a class="mail" href="mailto:${SITE.email}">${SITE.email}</a></aside>
<header class="bar"><div class="pill">${LOGO}<nav class="links" aria-label="Main">${nav}</nav><a class="btn button-sm req" href="${REQUEST}">Request manpower</a><button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button></div></header>
<div class="menu" id="menu" hidden><nav aria-label="Mobile">${nav.replaceAll('title-4', 'heading-5')}</nav><section class="menu-foot" aria-label="Call or WhatsApp us">${contactCards}</section></div>
<main id="main">${o.body}</main>
<footer><div class="wrap foot"><div>${LOGO_FULL}<p class="title-3">Empowering businesses through people.</p><p class="body-6 mute">${SITE.place}</p></div>
<nav aria-label="Quick links"><h2 class="title-4">Quick links</h2>${[['/', 'Home'], ['/about', 'About us'], ['/services', 'Services'], ['/industries', 'Industries'], ['/careers', 'Careers'], ['/business-partners', 'Business partnerships'], ['/contact', 'Contact us']].map(([h, l]) => `<a class="body-6" href="${h}">${l}</a>`).join('')}</nav>
<nav aria-label="Our services"><h2 class="title-4">Our services</h2>${[[0, 'Manpower outsourcing'], [1, 'Warehouse staffing'], [2, 'Quick commerce staffing'], [3, 'Logistics workforce'], [4, 'Retail staffing'], [6, 'Recruitment solutions']].map(([i, l]) => `<a class="body-6" href="/services#${SERVICES[i].id}">${l}</a>`).join('')}</nav>
<div><h2 class="title-4">Contact</h2>${SITE.phones.map(([d, n]) => `<a class="body-6" href="tel:+${n}">${d}</a>`).join('')}<a class="body-6" href="mailto:${SITE.email}">${SITE.email}</a><a class="body-6" href="${wa(SITE.phones[0][1])}" target="_blank" rel="noopener">WhatsApp us</a></div></div>
<div class="wrap fine caption-5"><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span><span><a href="/privacy">Privacy policy</a><a href="/terms">Terms and conditions</a><a href="/disclaimer">Disclaimer</a></span></div></footer>
<aside class="dock" aria-label="Quick contact"><a class="button-sm" href="tel:+${SITE.phones[0][1]}">${icon('phone')}Call</a><a class="button-sm" href="${(key === 'careers' ? apply : wa)(SITE.phones[1][1])}" target="_blank" rel="noopener">${icon('whatsapp-logo')}WhatsApp</a></aside>
</body></html>`;
};
for (const [k, o] of Object.entries(pages)) fs.writeFileSync(path.join(OUT, `${k}.html`), layout(k, o));

const indexable = Object.keys(pages).filter((k) => !pages[k].noindex);
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexable.map((k) => `<url><loc>${SITE.url}/${k === 'index' ? '' : k}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(`${OUT}/_headers`, `/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${BOOT_HASH}'; img-src 'self' https://images.unsplash.com data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/geist.woff2
  Cache-Control: public, max-age=31536000, immutable
`);
console.log(`Built ${Object.keys(pages).length} pages for ${SITE.url}, map uses ${dots.count} dots`);
