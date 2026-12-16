import { draftStories } from './portfolioDrafts';
import type { ProjectId } from './constants';

type Story = { problem: string; work: string; functionality: string };

export const projectStories = {
  'cafe-upgrade': {
    problem: "The café’s menu and location were hard to find on a phone. It needed a site that helped people decide what to order and find their way there.",
    work: "We refreshed the identity, photographed the food and coffee, and put the menu and directions at the top of the site. We organised the menu into drinks and baking, and we continue to manage the hosting.",
    functionality: "Customers can browse the menu, check what’s in each drink and find directions without searching through the site. The café has one place to share its food, coffee and visiting information.",
  },
  'nox-archive': {
    problem: 'We were using several apps to manage one project. Documents, tasks and conversations were spread across different tools, and getting the features we needed meant paying for several subscriptions. We wanted everything together in one app.',
    work: 'We built and host NOX Archive around a shared project workspace, bringing documents, tasks, sprints and conversations together. Our aim was to include more of the tools we needed in one place and reduce the cost of maintaining separate subscriptions.',
    functionality: 'We can keep a project’s context beside its work, open the same workspace on the web or Android, and spend less time moving between apps. The goal is one workspace that covers more of a project’s needs without a separate subscription for each tool.',
  },
  'vancouver-ice-cream': {
    problem: "The shop’s flavours change regularly, but older photos didn’t always reflect what was available. Customers needed to see the current selection before placing a preorder.",
    work: "We built a photo menu and a mobile app for preorders. Each flavour has a short description, and customers can explore combinations before ordering. Staff can update the selection as new batches are ready.",
    functionality: "Customers can check the current flavours, compare ingredients and put together an order on their phones. Flavour suggestions help them try combinations, such as pistachio with a berry ripple.",
  },
  'photography-portfolio': {
    problem: "The photographer needed a portfolio that showed the detail in the work without making visitors wait for an entire collection of large images to load on a phone.",
    work: "We grouped the photographs into collections and kept the images at the centre of the page. We added a simple index, a booking form and a companion app, and set up hosting for the portfolio.",
    functionality: "The photographer can share a collection from a phone, and clients can browse it in order or return to a specific image. Clear titles make it easier to discuss individual photographs and request a booking.",
  },
  'the-nox-projects': {
    problem: 'We wanted one website to show all our projects. As the parent company behind NOX Studio, NOX Archive and NOX Afterhours, The NOX Projects needed a homepage that brings those ventures together.',
    work: 'We built the parent company’s homepage with a short introduction to each venture and links to its own website. Visitors can see what we are building and choose the project they want to explore.',
    functionality: 'The homepage is the starting point for our projects. Visitors can follow the links to NOX Studio, open the NOX Archive workspace or explore NOX Afterhours.',
  },
  'la-clothing-brand': {
    problem: "The activewear label needed an identity and shop for its first collection. Campaign photography showed the clothes in motion, but shoppers also needed a closer look at the fabric and fit.",
    work: "We designed the identity and launch posts, then built the shop around campaign images, product close-ups and practical fit notes. We carried the same colours and type through to checkout.",
    functionality: "Shoppers can see when the collection launches and compare the fit of different pieces before buying. Product details show features that are harder to judge in campaign photos, such as waistbands and split hems.",
  },
  'catering-service-edmonton': {
    problem: "The caterer needed enquiries that included enough detail to prepare a quote. A date and headcount alone didn’t explain the menu, dietary needs or delivery arrangements.",
    work: "We built a menu planner that lets organisers choose dishes before adding their event details. We included questions about dietary requirements and building access, then moved the site to managed hosting.",
    functionality: "Organisers can review and adjust their menu before sending an enquiry. The caterer receives the food choices and event details together, making it easier to prepare a quote and plan delivery.",
  },
  'artisan-bakery': {
    problem: "Customers sometimes arrived before the bread they wanted was ready. The bakery needed a way to show its bake schedule and let people order for a suitable pickup time.",
    work: "We refreshed the identity and built a website and preorder app around the daily bake schedule. We linked each loaf to its ready time and pickup options, trained the team and set up hosting.",
    functionality: "Customers can choose their bread and see when it will be ready, or start with a pickup time and browse what’s available. They can order ahead before making the trip.",
  },
  'clothingsite-toronto': {
    problem: "Shopping the collection on a phone took too much back-and-forth between product pages, size options and the bag. The store needed a simpler way to browse and compare pieces.",
    work: "We rebuilt the storefront and created a companion shopping app. We added garment filters, put size choices beside the product photos, kept the bag in a side panel and shortened checkout. We also set up hosting.",
    functionality: "Shoppers can filter the collection, choose a size and check their bag without losing their place. They can review or remove items, then return to browsing before checking out.",
  },
  'brand-identity': {
    problem: "The clothing label needed a recognisable identity for its first releases. The logo had to work across lookbook photography and smaller, closely cropped social posts.",
    work: "We designed the logo, chose a high-contrast palette and wrote guidelines for using the identity on photography. We also set the type and layout rules for the launch posts.",
    functionality: "The team has a consistent identity it can use across campaign images and social content. The guidelines show how to place the logo and fit notes while keeping the clothing visible.",
  },
  'plumbing-service': {
    problem: "The company’s phone number was hard to find on the old site. Homeowners needed a clearer service list and a quicker way to call or request a visit.",
    work: "We moved the phone number and booking link to the top of the page. We rewrote the services around common problems, added a visit checklist and set up hosting.",
    functionality: "Customers can find the right service, call the company or prepare a booking from one place. The checklist helps them explain the problem and share access details before the plumber arrives.",
  },
  'event-hosting': {
    problem: "The event planner needed a reliable site for corporate enquiries. Organisers also needed a clearer picture of the rooms before discussing dates and booking details.",
    work: "We refreshed the identity, organised the photography by room and simplified the booking form. We added a planning calendar after the room descriptions and moved the site to managed hosting.",
    functionality: "Organisers can compare spaces and suggest a date with their enquiry. The calendar helps start the conversation; the planner confirms availability and the final booking details.",
  },
  'startup-marketing': {
    problem: "The startup was preparing for a funding announcement, but its website didn’t clearly explain the launch planner. Visitors needed to understand how it would help them organise a real launch.",
    work: "We refreshed the identity and rewrote the homepage around familiar launch tasks. We built an example planner that works backwards from a release date and moved the site to managed hosting before the announcement.",
    functionality: "Visitors can choose a launch type and enter a date to see when drafts, reviews and publishing are due. Changing the date updates the schedule, giving them a practical introduction to the product.",
  },
  'nox-afterhours': {
    problem: 'NOX Afterhours is our luxury streetwear label. We wanted it to have its own storefront and identity alongside our other ventures.',
    work: 'We built the label’s storefront and connected it to The NOX Projects so visitors can find it from our parent website.',
    functionality: 'Visitors can explore the label and its collections in a dedicated shopping interface. The screens show our own NOX Afterhours website.',
  },
  ...draftStories,
} satisfies Record<ProjectId, Story>;
