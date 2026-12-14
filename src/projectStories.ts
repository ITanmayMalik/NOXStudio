import type { ProjectId } from './constants';

type Story = { problem: string; work: string; functionality: string };

export const projectStories = {
  'cafe-upgrade': {
    problem:
      'Someone walking through Kelowna might want to check the pastry selection and find the café before deciding where to stop. On the old site, both the menu and the location were hard to find on a phone.',
    work: 'I refreshed the café’s identity and photographed the food and coffee. I gave the menu and directions their own links at the top of the page, then split the menu into hot drinks, iced drinks and baking. I set up hosting for the site and still run it today.',
    functionality:
      'Customers can switch from the coffee list to the pastry case without losing their place. Short descriptions explain what’s in each drink. Once they’ve decided, the Visit link takes them straight to the location and details about ordering at the counter.',
  },
  'nox-archive': {
    problem:
      'If a teammate changes a deadline in chat while I’m away from my desk, the original task can tell a different story by the time I get back. I wanted a way to check the conversation and the work it referred to in the same place.',
    work: 'I built and host NOX Archive. I made the project the starting point for the app, with its documents, tasks and team chat grouped together. I also gave recent projects and assigned work a place on the opening screen.',
    functionality:
      'I can open a recent project on my phone, read the discussion and check what’s assigned to me. When I’m back at my desk, the same project holds the files I need to pick up the work.',
  },
  'vancouver-ice-cream': {
    problem:
      'The flavours at this Vancouver shop change, and a customer who saw a scoop in a photo last week might be looking for it today. The shop needed a way to show the current selection before someone placed a preorder.',
    work: 'I built a photo menu for the website and a mobile app for preorders. I paired each scoop with a short description and added a way to explore flavour combinations. The shop can change the menu as new batches come out.',
    functionality:
      'Customers can browse the flavours, see what goes into each scoop and pick a combination. For example, choosing pistachio as the bottom scoop brings up a suggestion for a tart berry ripple on top. They can place a preorder through the app.',
  },
  'photography-portfolio': {
    problem:
      'The photographer wanted clients to see the detail in a landscape before deciding whether to commission a shoot. Loading a whole collection of large files up front meant a long wait for the first image on a phone.',
    work: 'I organised the photographs into sets and gave each image most of the screen. I kept the controls in the margin and added an index for people looking for a particular shot. I built the booking form and companion app, and I host the portfolio.',
    functionality:
      'The photographer can share a set from a phone. An editor can move through it in sequence or use the index to return to a particular frame. The title changes with the photograph, so both people can refer to the same image when discussing a booking.',
  },
  'the-nox-projects': {
    problem:
      'The NOX Projects is the parent company behind a design studio, a workspace app and a luxury streetwear label. Someone looking for a developer has a very different reason to visit from someone looking for clothing. The homepage had to make those choices clear.',
    work: 'I built a homepage that introduces each venture in a few lines, with a direct link to its own site. I also set up a preview so people can browse NOX Studio’s work without losing their place on the parent site.',
    functionality:
      'Visitors can head to NOX Afterhours to explore the label or open NOX Archive to try the workspace. Someone looking for help with a website can browse case studies and start a quote request right inside the studio preview.',
  },
  'la-clothing-brand': {
    problem:
      'The first collection had to carry the identity of a new LA activewear label. A running shot could show how a piece moved, but it was hard to judge the cut of the shorts or the height of a waistband from that shot alone.',
    work: 'I designed the identity and planned the launch posts around the track photography. For the shop, I paired the campaign images with close-ups and wrote fit notes for each piece. I carried the same type and colours through checkout.',
    functionality:
      'The countdown tells shoppers when the collection drops in Los Angeles time. They can switch between the shorts and tights to compare how each fits, down to the split at the hem and where the waistband sits.',
  },
  'catering-service-edmonton': {
    problem:
      'An Edmonton caterer needed more than a date and a request for lunch to prepare a quote. A boardroom meeting and a standing reception call for different food, and details like building access can change how the team plans delivery.',
    work: 'I moved menu selection ahead of the enquiry form. Planners can put dishes together and review their choices before adding event details. I included prompts about dietary needs and office delivery, then moved the site to the managed hosting I provide.',
    functionality:
      'A planner can start with a grazing board, add sandwiches and check the whole menu in one list. They can remove a dish or go back for another option. The enquiry brings the food choices and event details together so the caterer can price the job.',
  },
  'artisan-bakery': {
    problem:
      'The morning rush at this Plano bakery started before every loaf was out of the oven. Customers ordered at the counter, so someone who came in for focaccia could make the trip only to find it was still baking.',
    work: 'I refreshed the bakery’s identity and built a website and preorder app around the bake schedule. I put the ready time beside each loaf and connected the pickup choices to those times. I trained the bakery team on the preorder system. I also host the website.',
    functionality:
      'Customers can plan a pickup around the bread they want or the time they have. An early pickup shows the sourdough. Choose a later window and the rye and focaccia appear as they come out of the oven. Customers can preorder before heading over.',
  },
  'clothingsite-toronto': {
    problem:
      'When a collection dropped, shoppers came to this Toronto label’s store looking for a particular piece. On a phone, comparing similar cuts meant moving between product photos, size options and the bag just to check what they’d picked.',
    work: 'I rebuilt the store and made a companion shopping app. I put size selection beside each photo, added filters by garment type and kept the bag in a side panel. I shortened checkout and set up the hosting for the storefront.',
    functionality:
      'A shopper can narrow the collection to hoodies, check where each one falls and choose a size from the grid. The bag opens over the collection so they can check the style and size, remove an item or go back to the same spot before checkout.',
  },
  'brand-identity': {
    problem:
      'This Florida clothing label needed a recognisable identity for its first releases. A full-width lookbook photo leaves plenty of room for a name. A cropped post showing the fit of a sleeve can leave almost none.',
    work: 'I designed the logo and chose a high-contrast palette that works against both pale denim and dark fleece. I wrote guidelines for placing the mark on photography and using the same type across launch posts.',
    functionality:
      'The team can use the same identity on a wide collection shot and a close crop for social media. The lookbook shows how that works. The name sits on a solid panel, while the fit notes leave the photographs clear enough to see how the clothes hang.',
  },
  'plumbing-service': {
    problem:
      'When water starts collecting under a sink, finding a phone number matters more than knowing the name of the part that’s leaking. On this Nashville company’s old site, people had to hunt for contact details before they could ask for help.',
    work: 'I moved the phone number and booking link to the top of the site. I rewrote the service pages around problems people can see, like a dripping tap or a slow drain. I also built a visit checklist and set up the hosting.',
    functionality:
      'A homeowner can call straight away or choose a job to see what to have ready. For a leak in an apartment, the checklist asks where the water appears and who can let the plumber in. A business gets prompts about opening hours and site access.',
  },
  'event-hosting': {
    problem:
      'A Dallas event planner needed a reliable way to take corporate booking enquiries during busy periods. Before picking a date, an organiser might need to picture how a board meeting could turn into dinner or where guests would sit for speeches.',
    work: 'I moved the site to managed hosting and simplified the booking form. I also refreshed the identity and organised the photography by room. I put the planning calendar after the room descriptions so people could compare spaces before settling on a date.',
    functionality:
      'An organiser can compare a boardroom dinner in the Salon with a larger reception in the Hall, then mark a date to discuss. The calendar lets them plan a booking without implying the room is available. The planner confirms the details.',
  },
  'startup-marketing': {
    problem:
      'A Canadian startup was preparing for a funding announcement. People coming to the site for the first time needed to understand what its launch planner did. A list of scheduling features left them to work out how it would fit into their own week.',
    work: 'I refreshed the identity and wrote the homepage around familiar launch tasks. I built an example planner that works backwards from a release date, then moved the site to managed hosting before the announcement.',
    functionality:
      'Visitors can choose a product release, a retail launch or a move into a new market and see what each involves. When they enter a launch date, the planner shows when to finish drafts, review links and publish. Changing the date recalculates the schedule.',
  },
} satisfies Record<ProjectId, Story>;
