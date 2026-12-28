// One definition per form. The build renders it and the browser validates against it.
export const SERVICES = ['Manpower outsourcing', 'Warehouse staffing', 'Ecommerce and quick commerce staffing', 'Logistics and delivery workforce', 'Retail staffing', 'Security and facility manpower', 'Recruitment and HR solutions'];
export const INDUSTRIES = ['Ecommerce', 'Quick commerce', 'Warehousing', 'Logistics and supply chain', 'Retail and supermarkets', 'Manufacturing and industrial', 'Facility management', 'Corporate and business services', 'Other'];

const phone = { n: 'phone', l: 'Mobile number', t: 'tel', req: 1, auto: 'tel' };
const email = { n: 'email', l: 'Email address', t: 'email', req: 1, auto: 'email' };

export const FORMS = {
  enquiry: {
    label: 'Business enquiry', button: 'Submit business enquiry', nameField: 'contact',
    done: 'Your business enquiry is with our team. We will call or email you to discuss it.',
    fields: [
      { n: 'company', l: 'Company name', req: 1, auto: 'organization' },
      { n: 'contact', l: 'Contact person', req: 1, auto: 'name' },
      { n: 'designation', l: 'Designation', req: 1, auto: 'organization-title' },
      { ...email, l: 'Business email' }, phone,
      { n: 'industry', l: 'Industry', t: 'select', req: 1, opts: INDUSTRIES },
      { n: 'service', l: 'Required service', t: 'select', req: 1, opts: SERVICES },
      { n: 'headcount', l: 'Number of employees required', t: 'number', req: 1 },
      { n: 'role', l: 'Job role', req: 1 },
      { n: 'location', l: 'Deployment location', req: 1 },
      { n: 'timeline', l: 'Expected joining timeline', t: 'select', req: 1, opts: ['As soon as possible', 'Within 2 weeks', 'Within a month', '1 to 3 months', 'Still planning'] },
      { n: 'notes', l: 'Additional requirements', t: 'textarea' },
    ],
  },
  application: {
    label: 'Job application', button: 'Submit application', nameField: 'name',
    done: 'Your application has been received. We will call you if a suitable role opens up.',
    fields: [
      // Only what a first call needs is required. Many good candidates have no email or resume to hand.
      { n: 'name', l: 'Full name', req: 1, auto: 'name' }, phone,
      { n: 'location', l: 'Current location', req: 1 },
      { n: 'role', l: 'Preferred job role', req: 1 },
      { n: 'experience', l: 'Work experience', t: 'select', req: 1, opts: ['Fresher', 'Less than 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years'] },
      { n: 'preferred_location', l: 'Preferred job location' },
      { ...email, req: 0 },
      { n: 'qualification', l: 'Educational qualification' },
      { n: 'resume', l: 'Resume', t: 'file', hint: 'PDF, DOC or DOCX, up to 5 MB' },
      { n: 'notes', l: 'Additional information', t: 'textarea' },
    ],
  },
  recruiter: {
    label: 'Recruiter registration', button: 'Submit registration', nameField: 'name',
    done: 'Your registration has been received. We will contact you to discuss working together.',
    fields: [
      { n: 'name', l: 'Recruiter name', req: 1, auto: 'name' }, phone, email,
      { n: 'location', l: 'Current location', req: 1 },
      { n: 'experience', l: 'Recruitment experience', t: 'select', req: 1, opts: ['Less than 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years'] },
      { n: 'specialization', l: 'Recruitment specialization', req: 1 },
      { n: 'categories', l: 'Available candidate categories', t: 'textarea', req: 1 },
    ],
  },
  contact: {
    label: 'Contact enquiry', button: 'Send message', nameField: 'name',
    done: 'Your message has been received. We will get back to you on the details you shared.',
    fields: [
      { n: 'name', l: 'Full name', req: 1, auto: 'name' }, phone, email,
      { n: 'topic', l: 'How can we help?', t: 'select', req: 1, opts: ['Request a callback', 'Manpower requirement', 'Business partnership', 'Job application', 'Something else'] },
      { n: 'notes', l: 'Message', t: 'textarea', req: 1 },
    ],
  },
};

export const MAX_RESUME = 5 * 1024 * 1024;

export function checkField(f, raw) {
  const v = String(raw ?? '').trim();
  if (!v) return f.req ? `${f.l} is required.` : '';
  if (v.length > (f.t === 'textarea' ? 3000 : 160)) return `${f.l} is too long.`;
  if (f.t === 'email' && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v)) return 'Enter an email like name@company.com.';
  if (f.t === 'tel') {
    const d = v.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(v) || d.length < 10 || d.length > 15) return 'Enter a 10 digit mobile number.';
  }
  if (f.t === 'number' && !(/^\d+$/.test(v) && +v >= 1 && +v <= 100000)) return 'Enter a whole number, 1 or more.';
  if (f.t === 'select' && !f.opts.includes(v)) return 'Choose one of the options.';
  return '';
}
