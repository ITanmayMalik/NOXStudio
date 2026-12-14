export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  location?: string;
  year?: string;
  site?: string;
  problem: string;
  work: string;
  result?: string;
  alt: string;
};
export const FEATURED_COUNT = 6;
// IDs are public case study URLs and image filenames. Order determines numbering and next links.
export const PROJECTS: (Project & { displayId: string })[] = (
  [
    {
      id: 'cafe-upgrade',
      title: 'Café identity & site',
      client: 'Neighbourhood café',
      location: 'KELOWNA, BC',
      category: 'Branding, Web & Hosting',
      year: '2024',
      problem: 'The café’s menu and location were difficult to find on a phone.',
      work: 'I refreshed the identity and photographed the food and coffee. I also built the mobile menu and set up hosting.',
      result: 'Visitors can see what’s on the menu and find their way to the café before they set out.',
      alt: 'Coffee and pastries menu with a two-colour print of a coffee cup',
    },
    {
      id: 'nox-archive',
      title: 'NOX Archive',
      client: 'My own project · Workspace app',
      site: 'noxarchive.ca',
      category: 'Web & App Development',
      problem:
        'How do you keep project notes, tasks and conversations together when you switch between a desk and a phone?',
      work: 'I built NOX Archive around a shared project view, with documents, tasks and team chat in the same workspace.',
      alt: 'The NOX Archive demo workspace with recent projects and assigned tasks',
    },
    {
      id: 'vancouver-ice-cream',
      title: 'Ice cream preorders',
      client: 'Ice cream shop',
      location: 'VANCOUVER, BC',
      category: 'Web, App & Hosting',
      year: '2026',
      problem: 'A Vancouver ice cream shop wanted to take preorders even as the flavours changed.',
      work: 'I built a photo menu and a mobile ordering app, then set up the website and hosting.',
      result: 'Customers can check which flavours are available and order ahead on their phone.',
      alt: 'Vancouver ice cream shop with three illustrated cones',
    },
    {
      id: 'photography-portfolio',
      title: 'Photography portfolio',
      client: 'Photographer',
      location: 'NEW YORK CITY, NY',
      category: 'Web & App Development',
      year: '2025',
      problem: 'Clients needed to see large photographs without waiting for the entire gallery to load.',
      work: 'I organised the photographs into sets. I built a gallery with a booking form and a companion app.',
      result:
        'The photographer can send a specific set from a phone. Clients can browse it and request a booking.',
      alt: 'Mountain studies gallery with an illustrated ridge at sunset',
    },
    {
      id: 'the-nox-projects',
      title: 'The NOX Projects',
      client: 'My own project · Parent company',
      site: 'thenoxprojects.com',
      category: 'Website',
      problem:
        'How do you introduce a design studio, a workspace app and a luxury streetwear label under one name?',
      work: 'I built the parent website with separate introductions and links to NOX Studio, NOX Archive and NOX Afterhours.',
      alt: 'The NOX Projects homepage with the parent logo and links to its ventures',
    },
    {
      id: 'la-clothing-brand',
      title: 'LA clothing label',
      client: 'Activewear label',
      location: 'LOS ANGELES, CA',
      category: 'Branding & Web',
      year: '2025',
      problem: 'The shop needed to reflect the look of the label’s first collection.',
      work: 'I built the shop around photographs of the fabric and fit. I also designed the identity and planned the launch posts.',
      result:
        'The same art direction carries through from the first social post to the shop and checkout.',
      alt: 'Activewear store with track lanes in green and black',
    },
    {
      id: 'catering-service-edmonton',
      title: 'Catering enquiries',
      client: 'Corporate caterer',
      location: 'EDMONTON, AB',
      category: 'Web & Hosting',
      year: '2025',
      problem:
        'An Edmonton caterer needed more information from event planners before the team could quote a job.',
      work: 'I built a menu planner and enquiry form and moved the website to managed hosting.',
      result:
        'Planners can send their menu choices with the event details so the team can prepare a quote.',
      alt: 'Office lunch planner and an illustrated place setting',
    },
    {
      id: 'website-redesign',
      title: 'Technology website',
      client: 'Technology company',
      location: 'CALGARY, AB',
      category: 'Website Redesign',
      year: '2024',
      problem: 'A Calgary technology company’s services were hard to find on a phone.',
      work: 'I grouped services by customer need and built a responsive site with a chatbot for common questions.',
      result: 'Visitors can compare services, ask a question and book a consultation from the site.',
      alt: 'Calgary IT services with a blue illustration of stacked layers',
    },
    {
      id: 'artisan-bakery',
      title: 'Bakery ordering app',
      client: 'Artisan bakery',
      location: 'PLANO, TX',
      category: 'Branding, Web, App & Hosting',
      year: '2025',
      problem: 'A bakery in Plano took orders in person, even during the morning rush.',
      work: 'I refreshed the identity and built a site and app for preorders. I set up hosting and trained the bakery team.',
      result: 'Customers can choose their baked goods and place an order before they arrive.',
      alt: 'A golden loaf beside a link to the bakery pickup list',
    },
    {
      id: 'clothingsite-toronto',
      title: 'Clothing store & app',
      client: 'Clothing retailer',
      location: 'TORONTO, ON',
      category: 'Branding, Web & App',
      year: '2025',
      problem:
        'A Toronto label needed a storefront that could handle the rush around a collection release.',
      work: 'I rebuilt the store and made a shopping app with large product photos and a shorter checkout.',
      result:
        'Shoppers can move from a collection photograph to the product and checkout on their phone.',
      alt: 'A crewneck on a plum textile pattern in the Toronto store',
    },
    {
      id: 'brand-identity',
      title: 'Apparel identity',
      client: 'Clothing label',
      location: 'Florida, USA',
      category: 'Branding',
      year: '2024',
      problem: 'A Florida clothing label needed a recognisable identity for its first releases.',
      work: 'I designed the logo, chose the colours and wrote guidelines for social posts.',
      result: 'The team can carry the same look from a collection announcement through to launch day.',
      alt: 'Three illustrated hoodies in moss, chalk and coal',
    },
    {
      id: 'plumbing-service',
      title: 'Plumbing website',
      client: 'Plumbing company',
      location: 'NASHVILLE, TN',
      category: 'Web & Hosting',
      year: '2025',
      problem: 'People looking for a plumber in a hurry had to search the old site for contact details.',
      work: 'I put the phone number and booking form first, rewrote the service pages and set up hosting.',
      result: 'Homeowners can check which services are available and call or book from the same screen.',
      alt: 'Booking preparation guide and blue pipe bends',
    },
    {
      id: 'event-hosting',
      title: 'Event bookings',
      client: 'Event planner',
      location: 'DALLAS, TX',
      category: 'Hosting',
      year: '2025',
      problem: 'An event planner needed a reliable way to take corporate bookings during busy periods.',
      work: 'I simplified the booking form, refreshed the identity and moved the site to managed hosting.',
      result: 'Visitors can review past events and start a booking from the same site.',
      alt: 'Corporate event booking guide and burgundy arches',
    },
    {
      id: 'startup-marketing',
      title: 'Startup website',
      client: 'Technology startup',
      location: 'REMOTE / CANADA',
      category: 'Branding, Web & Hosting',
      year: '2025',
      problem:
        'A Canadian startup needed to explain a technical product to people seeing it for the first time.',
      work: 'I refreshed the identity, explained the product on the site and moved it to managed hosting before the funding announcement.',
      result: 'The new pages pair each feature with a clear next step for a prospective customer.',
      alt: 'Marketing service guide and an intersecting set of violet rings',
    },
  ] satisfies Project[]
).map((project, index) => ({ ...project, displayId: String(index + 1).padStart(2, '0') }));
