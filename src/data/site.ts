/*
 * All page content lives here — the equivalent of the old `renderVals()` in the
 * Claude design. Edit copy and lists in this one file; components read from it.
 */

export const site = {
  name: 'CNote Solutions',
  email: 'team@cnotesolutions.com',
  phone: '+263 77 297 2923',
  phoneHref: '+263772972923',
};

export type Project = {
  slug: string;
  name: string;
  sector: string;
  copy: string;
  href: string;
};

export const projects: Project[] = [
  { slug: 'vhakacha', name: 'Vhakacha', sector: 'Tourism', copy: 'A travel and stays platform — listings, availability and booking in one flow.', href: '#contact' },
  { slug: 'carebreak', name: 'Carebreak', sector: 'Health', copy: 'Respite-care scheduling that keeps carers, families and shifts in step.', href: '#contact' },
  { slug: 'aen', name: 'AEN', sector: 'Agriculture', copy: 'Field data capture for teams working where the signal drops.', href: '#contact' },
  { slug: 'lovejoy', name: 'Lovejoy Health', sector: 'Health', copy: 'Patient records and appointments for a growing private practice.', href: '#contact' },
  { slug: 'wifiniti', name: 'Wifiniti', sector: 'Connectivity', copy: 'Prepaid internet access with vouchers, payments and usage in the customer’s hands.', href: '#contact' },
];

export const clients: string[] = ['Vhakacha Pvt Ltd', 'TelOne', 'ACZ'];

export type Service = { num: string; title: string; copy: string };

export const services: Service[] = [
  { num: '01', title: 'Mobile apps', copy: 'iOS and Android from a single codebase, or native where the hardware demands it. Offline-first when your users are not always online.' },
  { num: '02', title: 'Web platforms', copy: 'Admin dashboards, customer portals and internal tools that stay fast once there is a decade of real data behind them.' },
  { num: '03', title: 'Integrations', copy: 'Mobile money and card payments, SMS and WhatsApp, accounting and ERP systems — including the legacy one nobody wants to open.' },
  { num: '04', title: 'API engineering', copy: 'Documented, versioned services your partners and your own future apps can build against without asking us how it works.' },
  { num: '05', title: 'Cloud & deployment', copy: 'Environments, pipelines, backups and monitoring, sized to what you actually run — not to what a sales deck says you will.' },
  { num: '06', title: 'Maintenance', copy: 'A fixed monthly retainer for updates, store releases, fixes and the small features that keep a product alive after launch.' },
  { num: '07', title: 'Product design', copy: 'Screens drawn and agreed before a line is written, so the scope you sign off is the scope you get.' },
];

export type Step = { num: string; title: string; copy: string };

export const steps: Step[] = [
  { num: '01', title: 'Scope', copy: 'A short paid discovery. We map the flows, name what is out of scope, and put a number against the work. You leave with a written plan you own — whether or not you hire us.' },
  { num: '02', title: 'Build', copy: 'Two-week cycles against a visible backlog. Every cycle ends with a build you can install on your own phone and a note on what changed. No status theatre.' },
  { num: '03', title: 'Ship', copy: 'Store submissions, production environment, handover documentation and every credential issued in your name. The repository has been yours since the first commit.' },
  { num: '04', title: 'Maintain', copy: 'Stay on a retainer, or take it in-house. If it is the second, we brief your team and stay reachable while they find their feet.' },
];

export type Sector = { title: string; copy: string };

export const sectors: Sector[] = [
  { title: 'Health', copy: 'Patient records, scheduling and care coordination — built for clinics, not for demos.' },
  { title: 'Agriculture', copy: 'Field data capture, input and supply tracking, and platforms that work with intermittent signal.' },
  { title: 'Tourism', copy: 'Listings, availability, bookings and the payment rails behind them.' },
  { title: 'Ecommerce', copy: 'Storefronts, checkout, stock and fulfilment that survive a launch week.' },
  { title: 'Finance', copy: 'Payments, lending workflows and reconciliation, with an audit trail that holds.' },
];

export const stack: string[] = ['TypeScript', 'React', 'React Native', 'Flutter', 'Node.js', 'Python', 'Laravel', 'PostgreSQL', 'AWS', 'Docker', 'CI/CD'];

export type Member = { slug: string; name: string; role: string };

export const team: Member[] = [
  { slug: 'team-1', name: 'Name', role: 'Engineering lead' },
  { slug: 'team-2', name: 'Name', role: 'Mobile engineer' },
  { slug: 'team-3', name: 'Name', role: 'Backend engineer' },
  { slug: 'team-4', name: 'Name', role: 'Product designer' },
];
