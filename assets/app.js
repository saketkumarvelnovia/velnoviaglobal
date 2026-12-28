import { FORMS, MAX_RESUME, checkField } from '/forms.mjs';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Reveal each block once */
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach((el) => seen.observe(el));

/* Tagline: words wake up one by one as they cross the trigger line */
const tag = $('[data-words]');
if (tag) {
  tag.innerHTML = tag.textContent.split(' ').map((w) => `<span>${w}</span>`).join(' ');
  const words = $$('span', tag);
  let queued = false;
  const paint = () => {
    queued = false;
    const r = tag.getBoundingClientRect(), from = innerHeight * 0.85, to = innerHeight * 0.4;
    const n = still ? words.length : Math.ceil(((from - r.top) / (from - to)) * words.length);
    words.forEach((w, i) => i < n && w.classList.add('lit'));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  paint();
}

/* Menu */
const burger = $('.burger'), menu = $('#menu');
const toggle = (open) => {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  document.body.classList.toggle('locked', open);
  for (const s of ['#main', 'footer', '.dock', '.util', '.skip']) $(s).inert = open;
  if (open) { menu.hidden = false; menu.offsetHeight; menu.classList.add('open'); } else { menu.classList.remove('open'); menu.hidden = true; }
};
$$('nav a', menu).forEach((a, i) => (a.style.transitionDelay = `${Math.min(i * 60, 400)}ms`));
burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => e.target.closest('a') && toggle(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); burger.focus(); } });
matchMedia('(min-width:1240px)').addEventListener('change', (e) => e.matches && !menu.hidden && toggle(false));

/* The phone bar waits until the hero has scrolled away, so it never covers the photos */
const hero = $('.hero');
if (hero) new IntersectionObserver(([e]) => $('.dock').classList.toggle('away', e.isIntersecting), { rootMargin: '-120px 0px 0px' }).observe(hero);

/* Service photo follows the row in focus */
const shots = $$('.stack img');
$$('.svc a').forEach((a) => ['pointerenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => shots.forEach((s, i) => s.classList.toggle('on', i === +a.dataset.i)))));

/* Workforce planner */
const plan = $('.plan');
if (plan) {
  const dots = $('#dots'), out = $('#plan-out'), range = $('#plan-n');
  dots.innerHTML = '<b></b>'.repeat(401);
  const all = [...dots.children];
  const draw = () => {
    const n = +range.value, role = $('input[name=role]:checked', plan).value.toLowerCase(), loc = $('#plan-loc').value.trim();
    all.forEach((d, i) => d.classList.toggle('on', i <= n));
    out.textContent = `${n} ${role}${loc ? ` in ${loc}` : ''}`;
  };
  plan.addEventListener('input', draw);
  plan.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = $('input[name=role]:checked', plan);
    location.href = `/business-partners?${new URLSearchParams({ role: role.value, service: role.dataset.service, headcount: range.value, location: $('#plan-loc').value.trim() })}#enquiry`;
  });
  draw();
}

/* Forms */
const params = new URLSearchParams(location.search);
$$('form[data-form]').forEach((form) => {
  const def = FORMS[form.dataset.form], button = $('button[type=submit]', form), problem = $('.form-err', form), label = button.textContent;
  const show = (n, msg) => {
    const el = form.elements[n];
    $(`#${el.id}-e`).textContent = msg;
    el.setAttribute('aria-invalid', !!msg);
    return msg;
  };
  const test = (f) => {
    const el = form.elements[f.n];
    if (f.t !== 'file') return checkField(f, el.value);
    if (el.disabled) return '';
    const file = el.files[0];
    if (!file) return f.req ? `${f.l} is required.` : '';
    if (!/\.(pdf|docx?)$/i.test(file.name)) return 'Upload a PDF, DOC or DOCX file.';
    return file.size > MAX_RESUME ? 'The file is over 5 MB.' : '';
  };
  for (const f of def.fields) {
    const el = form.elements[f.n], v = params.get(f.n);
    if (v && f.t !== 'file' && !checkField(f, v)) el.value = v;
    el.addEventListener('blur', () => (el.value || el.getAttribute('aria-invalid') === 'true') && show(f.n, test(f)));
    if (f.t === 'file' || f.t === 'select') el.addEventListener('change', () => show(f.n, test(f)));
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    problem.textContent = '';
    const bad = def.fields.filter((f) => show(f.n, test(f))).map((f) => f.n);
    if (show('consent', form.elements.consent.checked ? '' : 'Please agree so we can use your details.')) bad.push('consent');
    if (bad.length) return form.elements[bad[0]].focus();
    button.disabled = true; button.textContent = 'Sending'; form.setAttribute('aria-busy', 'true');
    const body = new FormData(form);
    let r;
    try {
      // Netlify Forms answers with a page, not data, so the status is what counts.
      if (body.get('resume') instanceof File && !body.get('resume').size) body.delete('resume');
      r = (await fetch('/', { method: 'POST', body })).ok ? { ok: true, message: def.done } : { error: 'Your details could not be sent. Please try again, or call or WhatsApp us.' };
    } catch { r = { error: 'We could not reach the server, so nothing was sent. Check your connection and try again, or call us.' }; }
    button.disabled = false; button.textContent = label; form.removeAttribute('aria-busy');
    if (!r.ok) { problem.textContent = r.error; return; }
    const box = document.createElement('div');
    box.className = 'done'; box.tabIndex = -1; box.setAttribute('role', 'status');
    for (const [tagName, cls, text] of [['h3', 'heading-5', 'Received'], ['p', 'body-3', r.message]]) { const n = document.createElement(tagName); n.className = cls; n.textContent = text; box.append(n); }
    form.replaceWith(box); box.focus();
  });
});
