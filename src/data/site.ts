/*
 * All page content lives here — the equivalent of the old `renderVals()` in the
 * Claude design. Edit copy and lists in this one file; components read from it.
 * Voice: warm and human, leading with track record + "built for real conditions".
 */

export const site = {
  name: 'CNote Solutions',
  email: 'team@cnotesolutions.com',
  phone: '+263 77 872 6842',
  phoneHref: '+263778726842',
  phoneAlt: '+263 77 297 2923',
  phoneAltHref: '+263772972923',
};

export type Project = {
  slug: string;
  name: string;
  sector: string;
  copy: string;
  href: string;
};

// `href` points to the live product; the Work cards open these in a new tab.
// `slug` is used for the screenshot filename in /assets/work/<slug>.png.
export const projects: Project[] = [
  { slug: 'vhakacha', name: 'Vhakacha', sector: 'Tourism', copy: 'A travel and stays platform that brings listings, availability and booking into one simple flow.', href: 'https://vhakachazw.firebaseapp.com/' },
  { slug: 'carebreak', name: 'Carebreak', sector: 'Health', copy: 'Respite-care scheduling that keeps carers, families and shifts in step — so nobody falls through the gaps.', href: 'https://carebreak-app-xij9.vercel.app/' },
  { slug: 'aen', name: 'AEN', sector: 'Agriculture', copy: 'Field data capture for teams working out where the signal drops — it just keeps working offline.', href: 'https://aen-zw.vercel.app/' },
  { slug: 'lovejoy', name: 'Lovejoy Health', sector: 'Health', copy: 'Patient records and appointments for a growing private practice, without the paperwork pile-up.', href: 'https://lovejoy.health/' },
  { slug: 'bantu', name: 'Bantu Afro Sound Society', sector: 'Music', copy: 'A home for Afro House and African music — releases, live sets and artist spotlights, all in one place.', href: 'https://www.bantuafrosoundsociety.com/' },
  { slug: 'sango', name: 'Sango', sector: 'Tourism', copy: 'A tourism portal for Zimbabwe — stays, tours, food and experiences, all bookable in one place.', href: 'https://sango-travel-client.vercel.app/' },
];

export const clients: string[] = ['Vhakacha Pvt Ltd', 'TelOne', 'ACZ'];

export type Service = { num: string; title: string; copy: string };

export const services: Service[] = [
  { num: '01', title: 'Mobile apps', copy: 'iOS and Android from one codebase — or fully native when the hardware calls for it. We build offline-first, because your users aren’t always online.' },
  { num: '02', title: 'Web platforms', copy: 'Dashboards, customer portals and internal tools that stay fast even after a decade of real data has piled up behind them.' },
  { num: '03', title: 'Integrations', copy: 'Mobile money and card payments, SMS and WhatsApp, accounting and ERP — including that legacy system nobody wants to open. We’ll open it.' },
  { num: '04', title: 'API engineering', copy: 'Documented, versioned services your partners — and your own future apps — can build on without ever asking us how it works.' },
  { num: '05', title: 'Cloud & deployment', copy: 'Environments, pipelines, backups and monitoring, sized to what you actually run — not to what a sales deck says you’ll need.' },
  { num: '06', title: 'Maintenance', copy: 'A simple monthly retainer for updates, store releases, fixes and the small features that keep a product alive long after launch.' },
  { num: '07', title: 'Product design', copy: 'Screens drawn and agreed before a line of code is written — so the scope you sign off is the scope you get.' },
];

export type Step = { num: string; title: string; copy: string };

export const steps: Step[] = [
  { num: '01', title: 'Scope', copy: 'We start with a short, paid discovery — mapping the flows, naming what’s out of scope, and putting a real number against the work. You walk away with a written plan you own, whether or not you hire us.' },
  { num: '02', title: 'Build', copy: 'Then we build in two-week cycles against a backlog you can see. Every cycle ends with something you can install on your own phone and a plain note on what changed. No status theatre.' },
  { num: '03', title: 'Ship', copy: 'When it’s ready, we handle store submissions, the production setup and the handover docs — with every credential issued in your name. The repository has been yours since commit one.' },
  { num: '04', title: 'Maintain', copy: 'After launch, stay on a retainer or take it in-house. If it’s in-house, we brief your team and stay reachable while they find their feet.' },
];

export type Sector = { title: string; copy: string };

export const sectors: Sector[] = [
  { title: 'Health', copy: 'Patient records, scheduling and care coordination — built for real clinics, not for demos.' },
  { title: 'Agriculture', copy: 'Field data capture, input and supply tracking, and tools that keep working when the signal doesn’t.' },
  { title: 'Tourism', copy: 'Listings, availability, bookings and the payment rails that sit behind them.' },
  { title: 'Ecommerce', copy: 'Storefronts, checkout, stock and fulfilment that hold up through a launch week.' },
  { title: 'Finance', copy: 'Payments, lending workflows and reconciliation — with an audit trail that actually holds.' },
];

export const stack: string[] = ['TypeScript', 'React', 'React Native', 'Flutter', 'Node.js', 'Python', 'Laravel', 'PostgreSQL', 'AWS', 'Docker', 'CI/CD'];
