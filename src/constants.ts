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
      work: 'I refreshed the identity, photographed the food and coffee, built a mobile menu and set up hosting.',
      result: 'Visitors can see what’s on the menu and find their way to the café before they set out.',
      alt: 'Coffee and pastry photographs beside the menu link',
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
      problem: 'A Vancouver creamery needed a way to take advance orders as the seasonal menu changed.',
      work: 'I built a photo menu and a mobile ordering app, then set up the website and hosting.',
      result: 'Customers can check which flavours are available and order ahead on their phone.',
      alt: 'Seasonal ice cream flavours with photographs and order buttons',
    },
    {
      id: 'stats-tracker',
      title: 'Water polo tracker',
      client: 'Water polo team',
      location: 'EDMONTON, AB',
      category: 'Web & App Development',
      year: '2025',
      problem: 'Generic score sheets left out the plays an Edmonton water polo team wanted to track.',
      work: 'I used the coaches’ match notes to design a mobile score sheet with custom fields and a live leaderboard.',
      result:
        'Coaches can log plays from the pool deck. Players and families can follow the standings as they change.',
      alt: 'A live water polo score sheet with controls for possession, shots and goals',
    },
    {
      id: 'photography-portfolio',
      title: 'Photography portfolio',
      client: 'Photographer',
      location: 'NEW YORK CITY, NY',
      category: 'Web & App Development',
      year: '2025',
      problem:
        'A photographer needed a way to show large images without making clients wait for a crowded gallery to load.',
      work: 'I organised the archive into sets and built a gallery, a booking form and a companion app.',
      result:
        'The photographer can send a specific set from a phone. Clients can browse it and request a booking.',
      alt: 'A monochrome mountain landscape and a link to the gallery',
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
      problem: 'A new label wanted its first collection to set the tone for the shop.',
      work: 'I designed the identity, planned the launch posts and built a shop around photographs of the fabric and fit.',
      result:
        'The same art direction carries through from the first social post to the shop and checkout.',
      alt: 'A monochrome activewear campaign and a link to the collection',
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
      alt: 'A table setting beside a link to plan a catering menu',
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
      alt: 'IT services arranged by category beside a chat panel',
    },
    {
      id: 'artisan-bakery',
      title: 'Bakery ordering app',
      client: 'Artisan bakery',
      location: 'PLANO, TX',
      category: 'Branding, Web, App & Hosting',
      year: '2025',
      problem: 'A bakery in Plano took orders in person, even during the morning rush.',
      work: 'I refreshed the identity, built a site and app for advance orders, set up hosting and trained the team.',
      result: 'Customers can choose their baked goods and place an order before they arrive.',
      alt: 'A close-up of seeded bread behind the bakery menu link',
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
      alt: 'A campaign photograph above the shopping link',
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
      alt: 'A close-up of the hoodie behind the collection title',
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
      alt: 'A tap beside a blue service booking button',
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
      alt: 'The booking link over a photograph of a table setting',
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
      alt: 'Four marketing services with links to their details',
    },
  ] satisfies Project[]
).map((project, index) => ({ ...project, displayId: String(index + 1).padStart(2, '0') }));
