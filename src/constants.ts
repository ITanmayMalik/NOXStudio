import { draftProjects } from './portfolioDrafts';
export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  location?: string;
  year?: string;
  site?: string;
  work: string;
  functionality?: string;
  alt: string;
};
export const FEATURED_COUNT = 6;
// IDs are public case study URLs and image filenames. Order determines numbering and next links.
const projects = [
  {
    id: 'the-nox-projects',
    title: 'The NOX Projects',
    client: 'Our own project · Parent company',
    site: 'thenoxprojects.com',
    location: 'Edmonton, AB',
    year: 'Ongoing',
    category: 'Web & Hosting',
    work: 'We built our parent company’s homepage to bring our projects together and link visitors to NOX Studio, NOX Archive and NOX Afterhours.',
    alt: 'The NOX Projects homepage with the parent logo and links to its ventures',
  },
  {
    id: 'nox-archive',
    title: 'NOX Archive',
    client: 'Our own project · Workspace app',
    site: 'noxarchive.ca',
    location: 'Edmonton, AB',
    year: 'Ongoing',
    category: 'Web, App & Hosting',
    work: 'We built NOX Archive to keep a project’s documents, tasks and conversations in one app, with fewer separate tools and subscriptions.',
    alt: 'The NOX Archive demo workspace with recent projects and assigned tasks',
  },
  {
    id: 'nox-afterhours',
    title: 'NOX Afterhours',
    client: 'Our own project · Luxury streetwear',
    site: 'www.noxafterhours.com',
    location: 'Edmonton, AB',
    year: 'Ongoing',
    category: 'Web & Hosting',
    work: 'We built a dedicated storefront for NOX Afterhours, our luxury streetwear label, and linked it from The NOX Projects.',
    alt: 'The NOX Afterhours storefront with the label’s logo and limited drops collection',
  },
  {
    id: 'cafe-upgrade',
    title: 'Café identity & site',
    client: 'Neighbourhood café',
    location: 'KELOWNA, BC',
    category: 'Branding, Web & Hosting',
    year: '2024',
    work: 'We refreshed the identity and photographed the food and coffee. We also built the mobile menu and set up hosting.',
    functionality: 'The mobile menu shows what’s available and how to get to the café.',
    alt: 'Stillwater Coffee House with a flat white and croissant on a wooden table',
  },
  {
    id: 'vancouver-ice-cream',
    title: 'Ice cream preorders',
    client: 'Ice cream shop',
    location: 'VANCOUVER, BC',
    category: 'Web, App & Hosting',
    year: '2026',
    work: 'We built a photo menu and a mobile ordering app, then set up the website and hosting.',
    functionality: 'Customers can check today’s flavours and preorder on their phones.',
    alt: 'Sundae Club ice cream menu and sprinkle cone',
  },
  {
    id: 'catering-service-edmonton',
    title: 'Catering enquiries',
    client: 'Corporate caterer',
    location: 'EDMONTON, AB',
    category: 'Web & Hosting',
    year: '2025',
    work: 'We built a menu planner and enquiry form and moved the website to managed hosting.',
    functionality: 'Planners can send menu choices and event details together for a quote.',
    alt: 'Gatherwell catering menu builder beside a grazing board',
  },
  {
    id: 'la-clothing-brand',
    title: 'LA clothing label',
    client: 'Activewear label',
    location: 'LOS ANGELES, CA',
    category: 'Branding, Web & Hosting',
    year: '2025',
    work: 'We built the shop around photographs of the fabric and fit. We also designed the identity and planned the launch posts.',
    functionality: 'The launch posts, shop and checkout use the same art direction.',
    alt: 'Relay Dept. track collection with sprinter and drop countdown',
  },
  {
    id: 'photography-portfolio',
    title: 'Photography portfolio',
    client: 'Photographer',
    location: 'NEW YORK CITY, NY',
    category: 'Web, App & Hosting',
    year: '2025',
    work: 'We organised the photographs into sets. We built a gallery with a booking form and a companion app.',
    functionality:
      'The photographer can share a set from a phone. Clients can browse the photos and request a booking.',
    alt: 'Ridge Index landscape gallery with mountain photographs',
  },
  {
    id: 'artisan-bakery',
    title: 'Bakery ordering app',
    client: 'Artisan bakery',
    location: 'PLANO, TX',
    category: 'Branding, Web, App & Hosting',
    year: '2025',
    work: 'We refreshed the identity and built a site and app for preorders. We set up hosting and trained the bakery team.',
    functionality:
      'Customers can see which loaves will be ready for their pickup window and order ahead.',
    alt: 'Proof & Grain bread selection and daily bake board',
  },
  {
    id: 'clothingsite-toronto',
    title: 'Clothing store & app',
    client: 'Clothing retailer',
    location: 'TORONTO, ON',
    category: 'Branding, Web, App & Hosting',
    year: '2025',
    work: 'We rebuilt the store and made a shopping app with large product photos and a shorter checkout.',
    functionality: 'On a phone, shoppers can go from a collection photo to the product and checkout.',
    alt: 'Miroir fleece catalogue with hoodie and crewneck filters',
  },
  {
    id: 'brand-identity',
    title: 'Apparel identity',
    client: 'Clothing label',
    location: 'Florida, USA',
    category: 'Branding & Hosting',
    year: '2024',
    work: 'We designed the logo, chose the colours and wrote guidelines for social posts.',
    functionality:
      'The guidelines show the team how to use the identity in posts leading up to a launch.',
    alt: 'Driftline Off Season streetwear lookbook',
  },
  {
    id: 'plumbing-service',
    title: 'Plumbing website',
    client: 'Plumbing company',
    location: 'NASHVILLE, TN',
    category: 'Web & Hosting',
    year: '2025',
    work: 'We put the phone number and booking form first, rewrote the service pages and set up hosting.',
    functionality: 'Homeowners can check services and call or book from one screen.',
    alt: 'Bendwell Plumbing with a plumber tightening a pipe connection',
  },
  {
    id: 'event-hosting',
    title: 'Event bookings',
    client: 'Event planner',
    location: 'DALLAS, TX',
    category: 'Hosting',
    year: '2025',
    work: 'We simplified the booking form, refreshed the identity and moved the site to managed hosting.',
    functionality: 'Visitors can look through past events and start a booking.',
    alt: 'The Vesper evening event spaces in Dallas',
  },
  {
    id: 'startup-marketing',
    title: 'Startup website',
    client: 'Technology startup',
    location: 'REMOTE / CANADA',
    category: 'Branding, Web & Hosting',
    year: '2025',
    work: 'We refreshed the identity, explained the product on the site and moved it to managed hosting before the funding announcement.',
    functionality: 'Visitors can enter a launch date to see when drafts and reviews are due.',
    alt: 'Outset startup launch planner',
  },
  ...draftProjects,
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]['id'];
/** The order shown on the site: Cedarvale takes a featured place and the catering site takes Cedarvale's old one. */
const trade: Partial<Record<ProjectId, ProjectId>> = { 'catering-service-edmonton': 'cedarvale-retreat', 'cedarvale-retreat': 'catering-service-edmonton' };
const ordered = projects.map((project) => (trade[project.id] ? projects.find((other) => other.id === trade[project.id])! : project));

export const PROJECTS: (Project & { id: ProjectId; displayId: string })[] = ordered.map(
  (project, index) => ({ ...project, displayId: String(index + 1).padStart(2, '0') }),
);
