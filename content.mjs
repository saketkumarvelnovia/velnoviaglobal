export const SITE = {
  // The live address. It feeds canonical links, the sitemap and social tags.
  url: 'https://velnoviaglobal.com',
  name: 'Velnovia Global Private Limited',
  email: 'contact@velnoviaglobal.com',
  phones: [['+91 9006863305', '919006863305'], ['+91 9189209050', '919189209050']],
  place: 'Bengaluru, Karnataka, India',
};

export const NAV = [['/', 'Home'], ['/about', 'About us'], ['/services', 'Our services'], ['/industries', 'Industries'], ['/workforce-solutions', 'Workforce solutions'], ['/careers', 'Careers'], ['/business-partners', 'Business partners'], ['/contact', 'Contact us']];

const p = (id) => `photo-${id}`;
export const LEADERS = [
  ['Saket Kumar', 'Director', 'saketkumar@velnoviaglobal.com'],
  ['Kunal Singh', 'Chief Executive Officer (CEO)', 'kunalsingh@velnoviaglobal.com'],
];

// The four hero photos are used nowhere else on the site.
export const HERO = [
  ['Logistics', p('1643194928491-dbc706a8c53e'), 'Logistics worker carrying large wrapped parcels'],
  ['Retail', p('1759334928681-dc7ad674138e'), 'Retail associate standing in front of stocked shelves'],
  ['Warehouse', p('1742203103007-8b79bdede0f8'), 'Smiling warehouse worker entering stock on a computer'],
  ['Production', p('1741437137065-7c5a403188ea'), 'Worker in a blue uniform and hair cover on a production floor'],
];

export const SERVICES = [
  { id: 'manpower-outsourcing', icon: 'users-three', t: 'Manpower outsourcing', s: 'Contract, temporary and permanent teams, supplied and coordinated for you.', img: p('1742535036852-6a13b900bd48'), alt: 'Three workers in blue uniforms packing goods side by side',
    d: 'Hand over the hiring, documentation and day to day coordination of your workforce while your managers stay in charge of the work. We supply skilled and unskilled people on the model that suits the job, whether that is a short contract or a permanent role.',
    items: ['Contractual manpower supply', 'Temporary staffing', 'Permanent staffing', 'Skilled and unskilled manpower', 'Bulk workforce deployment', 'Flexible workforce solutions', 'On demand staffing'] },
  { id: 'warehouse-staffing', icon: 'warehouse', t: 'Warehouse staffing', s: 'Pickers, packers, loaders, inventory staff and supervisors.', img: p('1741707042010-4e00d878f5b8'), alt: 'Warehouse worker at a computer station beside stacked cartons',
    d: 'Staff every stage from inbound to dispatch. We source people for the floor and the supervisors who run it, matched to your shifts, your volumes and the way your site works.',
    items: ['Warehouse associates', 'Picker and packer executives', 'Inventory support staff', 'Sorting and packaging employees', 'Loading and unloading workforce', 'Warehouse supervisors', 'Dark store operations staff'] },
  { id: 'ecommerce-quick-commerce', icon: 'lightning', t: 'Ecommerce and quick commerce staffing', s: 'Dark store and order processing teams, including peak season cover.', img: p('1753354868590-81ed82047c4f'), alt: 'Store associate in an apron carrying a crate of fresh produce',
    d: 'Order volumes move by the hour and by the season. We plan headcount with you ahead of sale periods and staff fulfilment centres and dark stores with people ready for fast, repetitive, accurate work.',
    items: ['Ecommerce warehouse workforce', 'Quick commerce dark store staffing', 'Store operations associates', 'Order processing staff', 'Peak season staffing', 'Flexible workforce deployment'] },
  { id: 'logistics-delivery', icon: 'moped', t: 'Logistics and delivery workforce', s: 'Rider sourcing, last mile teams and distribution support.', img: p('1779518079994-9fee6e348ec4'), alt: 'Workers moving a loaded cart across a busy city bridge',
    d: 'We recruit delivery riders and logistics staff for your network. Our role is sourcing and workforce coordination. We do not own or operate a delivery fleet or vehicles.',
    items: ['Delivery rider recruitment', 'Rider sourcing', 'Last mile delivery workforce', 'Logistics support staff', 'Distribution support', 'Supply chain workforce'] },
  { id: 'retail-staffing', icon: 'storefront', t: 'Retail staffing', s: 'Store associates, sales support and supervisors for one store or many.', img: p('1763475945531-7241e0015363'), alt: 'Store associate working beside shelves of homeware',
    d: 'Keep the shop floor staffed on weekdays, weekends and festival periods. We recruit for single outlets and for bulk openings across several locations.',
    items: ['Retail store associates', 'Sales support staff', 'Store operations executives', 'Retail supervisors', 'General store workforce', 'Bulk retail recruitment'] },
  { id: 'security-facility', icon: 'buildings', t: 'Security and facility manpower', s: 'Facility support staff and sourcing of security personnel.', img: p('1580842402762-6f5868c17412'), alt: 'Facility staff member with a housekeeping trolley in a corridor',
    d: 'Support staff who keep buildings, campuses and sites running. For security roles we source personnel and coordinate their documents. Where the law requires a licensed agency, we will tell you at the start.',
    items: ['Security personnel sourcing', 'Facility support staff', 'General support workforce', 'Operational support employees', 'Facility manpower coordination'] },
  { id: 'recruitment-hr', icon: 'identification-card', t: 'Recruitment and HR solutions', s: 'Sourcing, screening, interviews and onboarding, managed end to end.', img: p('1770626899426-baed57609a30'), alt: 'Recruiter seated at a desk ready for an interview',
    d: 'Use us as an extension of your HR team. We run the recruitment process from the first candidate call to the joining formalities, and you make the final decision.',
    items: ['Bulk recruitment', 'Candidate sourcing', 'Candidate screening', 'Interview coordination', 'Background verification coordination', 'Employee onboarding', 'Recruitment process management', 'HR and workforce coordination'] },
];

export const INDUSTRIES = [
  ['shopping-cart', 'Ecommerce', 'Picking, packing, sorting and returns staff for fulfilment centres.', p('1777026321659-64941fb943dd'), 'Aisle between tall racks in a fulfilment centre'],
  ['lightning', 'Quick commerce', 'Dark store teams who pick and hand over orders against the clock.', p('1631856954092-cb50fc7ac17a'), 'Associate checking stock on long shelves'],
  ['warehouse', 'Warehousing', 'Inbound, storage, inventory and dispatch teams with supervisors.', p('1644079446600-219068676743'), 'High racking in a large warehouse'],
  ['truck', 'Logistics and supply chain', 'Riders, loaders and distribution support for hubs and routes.', p('1721937127582-ed331de95a04'), 'Forklift working between warehouse racks'],
  ['storefront', 'Retail and supermarkets', 'Store associates, sales support and floor supervisors.', p('1764955307141-056b240923a1'), 'Shop aisle lined with everyday goods'],
  ['factory', 'Manufacturing and industrial operations', 'Helpers, production support and general industrial manpower.', p('1764114909312-c27b89ec7223'), 'Three workers setting up a machine press'],
  ['buildings', 'Facility management', 'Housekeeping, support and site staff for managed premises.', p('1763645440085-9388172e85b3'), 'Cleaning staff at work in a long corridor'],
  ['briefcase', 'Corporate and business services', 'Office support and administrative staff for business teams.', p('1714976327252-c114f61d8b22'), 'Office professional standing with arms folded'],
];

export const BENEFITS = [
  ['handshake', 'One partner to call', 'Sourcing, documents, attendance and payroll coordination sit with one team.'],
  ['chart-line-up', 'Headcount that follows your volumes', 'Add people for a new site or a sale period, then scale back when it ends.'],
  ['user-circle-check', 'You choose who joins', 'We share suitable profiles and you approve them before onboarding starts.'],
  ['arrows-clockwise', 'Cover when someone leaves', 'We coordinate a replacement so your shift plan holds.'],
  ['files', 'Paperwork kept in order', 'KYC, joining and attendance records are collected and organised as we go.'],
];

export const STEPS = [
  ['Requirement discussion', 'We understand your manpower needs, job profiles, location and workforce numbers.'],
  ['Workforce planning', 'We prepare a recruitment and deployment strategy.'],
  ['Candidate sourcing', 'We identify suitable candidates through our recruitment networks.'],
  ['Screening', 'We conduct preliminary screening and collect documents.'],
  ['Client selection', 'We share suitable candidate profiles for your approval.'],
  ['Onboarding', 'We coordinate employee documentation and joining formalities.'],
  ['Deployment', 'Approved employees are deployed at your designated locations.'],
  ['Ongoing management', 'We coordinate attendance, payroll, replacements and operational support.'],
];

export const FLOW = ['Client requirement', 'Workforce planning', 'Candidate sourcing', 'Screening and verification', 'Client approval', 'Employee onboarding', 'Workforce deployment', 'Payroll and attendance coordination', 'Continuous operational support'];

export const CAPABILITIES = [
  ['Hire', 'magnifying-glass', [['Bulk recruitment and hiring', 'Volume hiring across roles and sites.'], ['Candidate screening', 'First round checks against your job profile.'], ['Employee documentation', 'Joining papers collected and filed.'], ['KYC verification coordination', 'Identity and address documents followed up.'], ['Employee onboarding', 'Joining formalities before the first shift.']]],
  ['Run', 'calendar-check', [['Attendance management', 'Daily records kept for each site.'], ['Payroll management', 'Wage processing coordinated from attendance.'], ['Site supervisor coordination', 'Regular contact with the people on the floor.'], ['Workforce monitoring', 'Shortfalls spotted and followed up.'], ['Client reporting', 'Updates on headcount and attendance.']]],
  ['Support', 'headset', [['EPF and ESIC coordination', 'Handled wherever applicable.'], ['Employee replacement support', 'New candidates when someone leaves.'], ['Employee grievance coordination', 'A route for concerns to be heard and passed on.'], ['Statutory compliance coordination', 'Applicable requirements tracked with you.'], ['Operational support', 'Help with day to day workforce issues.']]],
];

export const COMPLIANCE = ['Employee KYC documentation', 'Employment documentation', 'Payroll coordination', 'EPF and ESIC coordination wherever applicable', 'Labour law compliance coordination', 'Employee attendance records', 'Background verification coordination', 'Workforce documentation', 'Transparent operational processes'];

export const WHY = [
  ['Pan India workforce solutions', 'One approach to sourcing and deployment, wherever your sites are.'],
  ['Scalable recruitment capabilities', 'Hiring plans built around your numbers.'],
  ['Bulk hiring support', 'Volume recruitment for new sites and busy seasons.'],
  ['Flexible staffing models', 'Contract, temporary, permanent and on demand.'],
  ['Dedicated operational coordination', 'People who follow up after deployment.'],
  ['Structured recruitment processes', 'Eight clear steps from requirement to support.'],
  ['Workforce replacement support', 'New candidates coordinated when someone leaves.'],
  ['Client focused service', 'Your job profile decides who we look for.'],
  ['Transparent communication', 'Straight answers on progress and shortfalls.'],
  ['Long term business relationships', 'We plan for the next requirement as well as this one.'],
];

export const FAQ = [
  ['Which roles can you staff?', 'Warehouse associates, pickers and packers, dark store staff, delivery riders, retail associates, supervisors, facility support staff, security personnel and general skilled or unskilled manpower.'],
  ['Where do you operate?', 'We are based in Bengaluru and take workforce requirements from across India. Tell us the deployment location and we will confirm how we would staff it.'],
  ['Do we approve candidates before they join?', 'Yes. We share suitable profiles after preliminary screening, and onboarding starts only for the people you approve.'],
  ['What happens if an employee leaves?', 'Tell us and we coordinate a replacement. Replacement support is part of how we manage a deployed workforce.'],
  ['Who handles attendance and payroll?', 'We coordinate both. Attendance records are kept for each site and used for payroll coordination.'],
  ['Do you handle EPF and ESIC?', 'We coordinate EPF and ESIC wherever they apply to the engagement. We agree the responsibilities with you before deployment.'],
  ['Do you provide delivery vehicles?', 'No. We recruit and source riders. We do not own or operate a delivery fleet.'],
  ['How do we get started?', 'Send us the roles, headcount, location and joining timeline through the business enquiry form, or call either of our numbers.'],
];

export const LEGAL = {
  privacy: ['Privacy policy', 'How Velnovia Global collects, uses and protects the information you share.', [
    ['Who we are', 'Velnovia Global Private Limited, based in Bengaluru, Karnataka, India, runs this website. In this policy, we and us mean the company.'],
    ['What we collect', 'We collect only what you enter in our forms. For businesses, this is company and contact details and your workforce requirement. For candidates and recruiters, this is contact details, location, experience, qualification and any resume you upload.'],
    ['How we use it', 'We use business details to respond to your enquiry. We use candidate details to consider you for suitable roles and to contact you about them. We use recruiter details to discuss working together.'],
    ['Who sees it', 'Submissions are stored with our website hosting provider, and only people we authorise can open that inbox. Resumes are never published on this website. We may share a candidate profile with an employer considering that person for a role. We use service providers for hosting and email delivery. We do not sell personal information.'],
    ['How long we keep it', 'We keep information while it is useful for the purpose you shared it for, or as long as the law requires. You can ask us to delete it sooner.'],
    ['Your choices', 'You can ask to see, correct or delete your information, or withdraw your consent, by writing to ' + SITE.email + '. You can raise any complaint about your information at the same address.'],
    ['WhatsApp and phone', 'If you contact us or apply on WhatsApp, your messages are also handled by WhatsApp under its own privacy policy.'],
    ['Cookies', 'This website does not use advertising or tracking cookies. Photographs are loaded from Unsplash, which receives your internet address when your browser requests them.'],
  ]],
  terms: ['Terms and conditions', 'The terms that apply when you use this website.', [
    ['Using this website', 'This website gives information about the services of Velnovia Global Private Limited. By using it, you agree to these terms.'],
    ['Enquiries are not contracts', 'Submitting a form does not create a contract. Workforce services are provided only under a separate written agreement that sets out scope, responsibilities and fees.'],
    ['Job applications', 'Submitting an application does not guarantee an interview, a job or a response within a set time. Information you provide must be true and your own.'],
    ['Acceptable use', 'Do not submit false information, upload harmful files, or try to interfere with the website or access information that is not yours.'],
    ['Content and brand', 'The Velnovia name, logo and website text belong to the company or its licensors and may not be reused without permission.'],
    ['Governing law', 'These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction.'],
  ]],
  disclaimer: ['Disclaimer', 'What the information on this website does and does not promise.', [
    ['General information', 'The content here describes our services in general terms. It is not legal, financial or employment advice, and details may change.'],
    ['Services depend on the agreement', 'Availability, timelines and responsibilities depend on the role, location and written agreement for each engagement.'],
    ['Compliance coordination', 'References to payroll, EPF, ESIC, labour law and verification describe coordination support, wherever applicable. They are not a claim that any specific registration, licence or approval is held.'],
    ['Security and delivery roles', 'We source personnel. We do not present ourselves as a licensed security agency or as an operator of a delivery fleet.'],
    ['Photographs', 'Photographs on this website are illustrative and do not show our clients or employees.'],
  ]],
};
