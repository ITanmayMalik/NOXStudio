/**
 * PORTFOLIO DATA MANAGEMENT GUIDE
 * 
 * To add a new project to the portfolio:
 * 1. Copy an existing project object block (from { to },).
 * 2. Paste it at the end of the PROJECTS array.
 * 3. Update the 'id' to a unique string (no spaces, e.g., "new-project-name").
 * 4. Update 'displayId' to the next sequential number (e.g., "04").
 * 5. Fill in the title, location, category, etc.
 * 
 * To edit an existing project:
 * - Find the project block in the array and change the text values.
 * - Changing the 'id' will change the URL of the project detail page.
 */

export const PROJECTS = [





  ///full block
  {
    id: "brand-identity", // Unique identifier used in the URL (e.g., /portfolio/brand-identity)
    displayId: "01",      // Number shown in the small label
    title: "Brand Identity Revamp",
    location: "Florida, USA",
    category: "Branding",
    year: "2024",
    problem: "They had a great business idea but their look didn't reflect how good they actually were. It was confusing for them and new customers.",
    system: "We cleaned up everything. New logo, fresh colors, and a clear set of rules for how to use them across social media.",
    result: "Customers finally get what they do at a glance. They've seen a noticeable jump in people reaching out since the launch.",
    image: "/unforsaken.png",
    fullDescription: "This project was about taking a raw idea and turning it into something real. When we started, it was a total blank slate. The goal wasn't just to push another clothing line, but to build a genuine community around a meaningful message. Instead of relying on traditional ads, we focused on crafting a strong visual identity and connecting with people organically. The response was incredible, we grew from absolutely zero to over 245,000 loyal followers. I helped lay the foundation and scale the brand to a point where it was self-sustaining and thriving, before eventually stepping away to pursue other projects.",
    process: [
      { step: "01 / DISCOVERY", detail: "Defining the core message, target demographic, and a distinct visual aesthetic that would cut through the noise of the apparel market." },
      { step: "02 / SCOPING", detail: "Creating a scalable social media roadmap, establishing content pillars, and structuring high-impact product drops." },
      { step: "03 / DRAFTING", detail: "Deploying the brand identity across all touchpoints, producing viral-ready organic content, and fostering deep community interaction." },
      { step: "04 / PRECISION", detail: "Refining the community funnel and accelerating momentum to hit the 245k milestone, ultimately delivering a massive, self-sustaining audience." }
    ],
    
    stats: [
      { label: "Followers", value: "+245k" },
      { label: "Leads", value: "+30%" },
      { label: "Recognition", value: "Med-High" }
    ]
  },





  {
    id: "website-redesign",
    displayId: "02",
    title: "Website Redesign",
    location: "CALGARY, AB",
    category: "Website Redesign",
    year: "2024",
    problem: "Their old site was a very basic, slow to load and hard to navigate on a phone. It was putting off potential clients.",
    system: "We built a simple, fast-loading site that looks great on any screen. We cut all the fluff and focused on their best work.",
    result: "The site is now their best salesperson. It's easy for people to find what they need and book a consultation in seconds.",
    image: "/gleltech.png",
    fullDescription: "For this Alberta-based tech company, we completely revamped their online presence and added an AI chatbot. The old site was a textbook example of a generic template that didn't do justice to their innovative work. We started by stripping away all the unnecessary elements and focused on showcasing their services and industry expertise. The new design is not only visually striking but also optimized for speed and mobile usability, resulting in a significant boost in user engagement and conversion rates. The AI chatbot was a game-changer, providing instant support and guiding visitors through their offerings, which further enhanced the user experience and increased lead generation. AI integration was a key part of the project, allowing us to create a more interactive and personalized experience for visitors, which set them apart from competitors and positioned them as a forward-thinking leader in their field.",
    process: [
      { step: "01 / DISCOVERY", detail: "A direct consultation to dive into the website requirements and functional needs." },
      { step: "02 / SCOPING", detail: "Providing a transparent estimate of costs and a structured timeline for the project." },
      { step: "03 / DRAFTING", detail: "Building a functional skeleton to explore the layout and ensure the design direction matches the vision. Adding an AI chatbot simplified navigation through the site." },
      { step: "04 / PRECISION", detail: "Finalizing every detail for launch, delivering a clean, professional system ready for customers. Complete the AI chatbot integration with the required functionality and knowledge base." }
    ],
    stats: [
      { label: "Traffic", value: "+60%" },
      { label: "User Engagement", value: "+45%" },
      { label: "Consultations Booked", value: "+32%" }
    ]
  },


  {
    id: "stats-tracker",
    displayId: "03",
    title: "Custom Sports Stats Tracker (Website/App)",
    location: "EDMONTON, AB",
    category: "Web & App Development",
    year: "2025",
    problem: "A local sports league wanted a way to track player stats and display them on their website. Off-the-shelf solutions were too generic and didn't fit their needs of tracking custom stats.",
    system: "we built a custom web app that allows them to input player stats after each game and automatically updates a public-facing leaderboard on their site. The design is clean and matches their exact needs, tracking EVERY LITTLE STAT.",
    result: "The league now has a sleek, easy-to-use system for tracking player performance. Players and parents love the new leaderboard, and it's become a core part of their tournament experience.",
    image: "/statstracker.png",
    fullDescription: "For this competitive water polo team, we built a fully custom stats tracking system designed specifically around their needs, since no existing public tools supported the level of detail they required. The previous tracker was either manual or limited to generic sports platforms that didn't capture the sport-specific performance metrics that mattered most to coaches. We completely rethought the experience and focused on building a fast, intuitive system that works seamlessly in real game environments. Coaches can quickly input detailed match stats during and after each game, including custom-defined metrics unique to their team's strategy, while parents and players get instant access to a clean, real-time leaderboard. The entire platform was designed to be extremely user friendly, with a strong focus on mobile usability since most updates happen courtside. The result is a smooth, reliable system that has become a core part of how the team tracks performance, reviews games, and keeps players and families engaged throughout the season.",
    process: [
      { step: "01 / DISCOVERY", detail: "Direct consultation with coaches to understand team structure, game flow, and the exact custom stats needed for performance tracking." },
      { step: "02 / SCOPING", detail: "Defined all custom stat categories, user roles, and system requirements with a clear timeline and development structure." },
      { step: "03 / DRAFTING", detail: "Built a functional prototype of the dashboard and live leaderboard to ensure fast, intuitive stat entry during real match conditions." },
      { step: "04 / PRECISION", detail: "Refined UI and performance for flawless mobile and desktop usage, ensuring the system was reliable during live games and fully ready for team-wide adoption." }
    ],

    stats: [
      { label: "Tracking Accuracy", value: "100% (Custom Metrics Supported)" },
      { label: "Coaching Efficiency", value: "+70% (Easier to use mid game)" },
      { label: "Audience Engagement", value: "+45%" }
    ]
  },
  {
    id: "startup-marketing",
    displayId: "04",
    title: "Startup Marketing Engine",
    location: "REMOTE / CANADA",
    category: "Branding, Web & Hosting",
    year: "2025",
    problem: "A growth-stage startup needed a high-performance marketing site and a cohesive visual identity that could handle rapid scaling and clearly communicate complex technical features.",
    system: "We executed a full branding overhaul and built a specialized marketing engine with a focus on load speeds, clear CTAs, and a robust hosting infrastructure designed for high-traffic spikes.",
    result: "The launch resulted in a significant increase in lead conversion and reliable performance during their series funding announcement.",
    image: "/marketingwebsite.png",
    fullDescription: "When you're a startup moving this fast, your website and brand shouldn't be the things holding you back. We built this marketing site and redid their entire visual identity to be a genuine engine for growth - one that actually explains technical features without putting people to sleep. We prioritized a speed-first architecture to make sure it wouldn't crash when traffic spiked during their funding news. Beyond just the look, we moved them over to our managed hosting stack, which basically means they never have to worry about the site going down while they're focused on building their own product. Since the move, they've seen actual leads coming in through the site that actually understand what they're buying.",
    process: [
      { step: "01 / DISCOVERY", detail: "Getting into the weeds of the product roadmap to figure out how to talk about technical value properly." },
      { step: "02 / ARCHITECTURE", detail: "Building a site structure that makes sense to people and guides them naturally toward a call to action." },
      { step: "03 / DEPLOYMENT", detail: "Setting up the full infrastructure with global CDN delivery so the site is fast everywhere on earth." },
      { step: "04 / OPTIMIZATION", detail: "Ongoing monitoring to make sure users are actually doing what we want them to do on the page." }
    ],
    stats: [
      { label: "Conversion Rate", value: "+24%" },
      { label: "Uptime", value: "99.9%" },
      { label: "Load Speed", value: "<1s" }
    ]
  },
  {
    id: "cafe-upgrade",
    displayId: "05",
    title: "Local Cafe Transformation",
    location: "KELOWNA, BC",
    category: "Branding, Web & Hosting",
    year: "2024",
    problem: "An established cafe had a dated site and a look that didn't match their quality, making it hard for new customers to find them or see the menu.",
    system: "We refreshed their look and rebuilt the site with a focus on a simple mobile menu and clean photography, all backed by our reliable hosting.",
    result: "More customers in the shop and a big jump in people checking the menu online.",
    image: "/localcafe.png",
    fullDescription: "This was about helping a local spot look as good online as it feels in person. We tightened up their whole look to match the high-quality coffee they serve. We put the focus exactly where it belongs: the food and the location. We worked with them on honest photography and built a menu that's actually easy to read on a phone. It's now hosted on our managed service, so it stays fast and reliable. It's been great to see more new faces showing up at the cafe because they finally found the menu properly online.",
    process: [
      { step: "01 / REVIEW", detail: "Figuring out where people were getting stuck on the old site." },
      { step: "02 / LOOK & FEEL", detail: "Coming up with a style that matches the personality of the shop." },
      { step: "03 / MOBILE BUILD", detail: "Developing a menu that's light and easy to use on the go." },
      { step: "04 / HOSTING", detail: "Moving them to our managed hosting so they never have to think about tech stuff again." }
    ],
    stats: [
      { label: "Online Views", value: "+42%" },
      { label: "New Customers", value: "+20%" }
    ]
  },
  {
    id: "photography-portfolio",
    displayId: "06",
    title: "Photography Portfolio",
    location: "NEW YORK CITY, NY",
    category: "Web & App Development",
    year: "2025",
    problem: "An independent photographer's work was being lost in a cluttered, slow site that didn't let the images breathe.",
    system: "We built a clean, fast gallery and a companion mobile app focused entirely on their high-quality work and a simple booking process.",
    result: "A professional digital home and mobile presence that showcases their craft and has led to better client inquiries.",
    image: "/photographysite.png",
    fullDescription: "When your work is visual, the website and app should stay out of the way. We took this photographer's archive and built a gallery and mobile experience that prioritizes speed and clarity. No fluff, no distracting animations: just the work. We implemented a simple navigation system so they can share specific sets with clients instantly from their phone. The site and app handle high-res images effortlessly without the usual lag, helping them land larger commercial contracts because the presentation finally matches the quality of the photography.",
    process: [
      { step: "01 / IMAGE REVIEW", detail: "Determining the best way to show high-res work without slowing down the site or app." },
      { step: "02 / LAYOUT", detail: "Building a clean grid that looks perfect for both vertical and horizontal shots." },
      { step: "03 / MOBILE EXPERIENCE", detail: "Making sure the portfolio feels light and fast on both the web and the dedicated app." },
      { step: "04 / DEPLOYMENT", detail: "Launching on our high-performance setup for smooth browsing across all devices." }
    ],
    stats: [
      { label: "Load Time", value: "<0.8s" },
      { label: "Client Inquiries", value: "+25%" }
    ]
  },
  {
    id: "plumbing-service",
    displayId: "07",
    title: "Professional Service Platform",
    location: "NASHVILLE, TN",
    category: "Web & Hosting",
    year: "2025",
    problem: "A local service company was losing leads because their old site was hard to use and didn't look professional.",
    system: "We streamlined their service pages and added a simple booking system, wrapped in a reliable and clean design.",
    result: "A big jump in service requests and better visibility for people searching for help locally.",
    image: "/plumbingsite.png",
    fullDescription: "For trade services, the website is a tool for getting jobs. We rebuilt this site to be extremely functional for people in a hurry. When someone needs help fast, they don't want to read a blog; they want a phone number and a booking form. We moved the most important actions to the top and kept the design clean and professional to build trust. We also set up the SEO foundation so they show up exactly when local homeowners are looking for help. It’s now a reliable lead-generation machine that works as hard as they do.",
    process: [
      { step: "01 / FLOW", detail: "Mapping out the fastest route from landing on the page to booking a call." },
      { step: "02 / UPDATED LOOK", detail: "Refreshing the visual style to feel modern and established." },
      { step: "03 / LOCAL SEARCH", detail: "Improving local search signals to reach the surrounding area." },
      { step: "04 / BOOKING", detail: "Setting up a simple funnel so inquiries go straight to their team." }
    ],
    stats: [
      { label: "New Leads", value: "+50%" },
      { label: "Mobile Users", value: "+38%" }
    ]
  },
  {
    id: "clothingsite-toronto",
    displayId: "08",
    title: "E-Commerce Platform & Mobile App",
    location: "TORONTO, ON",
    category: "Branding & Redesign",
    year: "2025",
    problem: "A fast-growing clothing brand needed a better storefront and mobile experience that could handle product drops without slowing down.",
    system: "We redesigned the site and built a custom shopping app with a focus on clean imagery and a fast checkout process.",
    result: "Flawless performance during high-traffic drops and a measurable improvement in sales across web and mobile.",
    image: "/va-clothingsite.png",
    fullDescription: "E-commerce is about making it easy to buy. For this apparel brand, we built a shopping experience and a dedicated mobile app that feels premium but stays incredibly lightweight. We focused on large product images and a layout that works perfectly for mobile shoppers on the go. We also made sure the site and app could handle the massive traffic spikes that happen during limited edition drops. No spinning icons, no 'server busy' messages. It’s a clean environment that lets the clothes do the talking while the apps handle the heavy lifting during their biggest sales days.",
    process: [
      { step: "01 / VISUAL ALIGN", detail: "Making the digital store and app match the brand's physical aesthetic." },
      { step: "02 / SHOPPING UI", detail: "Designing a simple way for people to find and buy products on any device." },
      { step: "03 / SCALE", detail: "Ensuring the site and app stay fast even when thousands of people visit at once." },
      { step: "04 / LAUNCH", detail: "Going live with a new storefront and mobile app that tracks every customer touchpoint." }
    ],
    stats: [
      { label: "Drop Success", value: "100% Uptime" },
      { label: "Conversion Rate", value: "+40%" }
    ]
  },
  {
    id: "artisan-bakery",
    displayId: "09",
    title: "Artisan Bakery Store & Ordering App",
    location: "PLANO, TX",
    category: "Branding, Web, App & Hosting",
    year: "2025",
    problem: "A local bakery wanted to start taking online orders but had no digital presence, leading to missed sales during their busiest hours.",
    system: "We built a simple online ordering system and a dedicated customer app, while refreshing their look to match their high-quality goods.",
    result: "Successful expansion into online sales and app orders, reaching more customers and making the morning rush easier to manage.",
    image: "/bakerysite.png",
    fullDescription: "Helping a local bakery move online is about making their daily rush more manageable. We built an ordering platform and a dedicated mobile app that allows customers to pre-order their favorites, which effectively smoothed out their daily traffic. We refreshed their look to feel warm and 'small-batch' while keeping the actual website and app fast. It’s hosted and managed by us, so the owners can focus on baking instead of worrying about tech updates. The result is a modernized local business that’s now reaching people outside of just their immediate neighborhood through their own custom app.",
    process: [
       { step: "01 / STYLE AUDIT", detail: "Creating a visual style that feels authentic to the bakery." },
       { step: "02 / ORDER SYSTEM", detail: "Setting up a simple, non-intrusive way for customers to pre-order via web or app." },
       { step: "03 / SITE & APP BUILD", detail: "Developing light digital tools that put the seasonal menu front and center." },
       { step: "04 / SUPPORT", detail: "Onboarding the team and launching on our managed hosting." }
    ],
    stats: [
      { label: "Online Orders", value: "+45%" },
      { label: "Online Traffic", value: "+30%" }
    ]
  },
  {
    id: "event-hosting",
    displayId: "10",
    title: "Event Hosting Platform",
    location: "DALLAS, TX",
    category: "Hosting",
    year: "2025",
    problem: "An event planning company needed a more professional digital presence and reliable hosting to manage bookings for high-end corporate events.",
    system: "We redesigned their primary platform to be cleaner and more direct, then moved them to our performance-tuned hosting stack with 24/7 uptime.",
    result: "Higher client trust and 24/7 uptime during peak booking seasons.",
    image: "/eventplanning.png",
    fullDescription: "For high-end event planning, your digital presence needs to reflect the quality of the events you host. We rebuilt this platform from the ground up, stripping away the clutter and focusing on what matters: the experience. We implemented a clean, simple booking flow and polished the visual identity to feel more established. By moving them to our managed hosting, we ensured the site stays fast and responsive when hundreds of clients are trying to book at once. It's now a professional tool that works as effectively as their team does in person with guaranteed 24/7 uptime.",
    process: [
      { step: "01 / RESET", detail: "Evaluating the old platform to see where potential clients were dropping off." },
      { step: "02 / DESIGN", detail: "Creating a cleaner, more established look for the brand." },
      { step: "03 / BUILD", detail: "Developing a fast, reliable site that handles high-traffic booking cycles." },
      { step: "04 / HOSTING", detail: "Launching on our specialized hosting stack for maximum reliability and 24/7 uptime." }
    ],
    stats: [
      { label: "Uptime", value: "24/7" },
      { label: "Client Bookings", value: "+35%" }
    ]
  },
  {
    id: "vancouver-ice-cream",
    displayId: "11",
    title: "Ice Cream Shop Digital Experience",
    location: "VANCOUVER, BC",
    category: "Web, App & Hosting",
    year: "2026",
    problem: "A popular Vancouver creamery needed a refined digital presence and a custom ordering app to manage peak season volume without the wait times.",
    system: "We developed a mobile-first ordering app and a visual-heavy website, fully managed and hosted for maximum reliability during high-traffic windows.",
    result: "A smoother ordering process for customers and a measurable increase in pre-order revenue since the digital expansion.",
    image: "/icecreamshop.png",
    fullDescription: "In the ice cream business, presentation is everything. We built a digital experience that prioritizes visual storytelling and user speed. The platform allows customers to browse seasonal flavors and place pre-orders through a dedicated mobile app, which effectively reduced physical lines during the summer rush. We handled the entire technical stack, from the custom app build to the high-performance hosting, ensuring that the technology never gets in the way of a great scoop. It's a clean, modern extension of their physical shop that's ready to scale with them as they open new locations in 2026.",
    process: [
      { step: "01 / FLAVOR AUDIT", detail: "Translating a menu of over 50 rotating flavors into a logical, easy-to-browse digital catalog." },
      { step: "02 / APP BUILD", detail: "Developing a lightweight custom ordering app focused on speed and high-res visual engagement." },
      { step: "03 / UI DESIGN", detail: "Crafting a playful yet professional interface that matches the brand's local personality." },
      { step: "04 / SCALE", detail: "Deploying on our managed hosting stack to handle massive traffic spikes on hot weekends." }
    ],
    stats: [
      { label: "App Adoption", value: "+40%" },
      { label: "Order Efficiency", value: "3x Faster" }
    ]
  },
  {
    id: "la-clothing-brand",
    displayId: "12",
    title: "LA Clothing Brand Identity",
    location: "LOS ANGELES, CA",
    category: "Branding & Web",
    year: "2025",
    problem: "A new label in the Los Angeles fashion scene needed a visual identity and storefront that felt more like a creative project than a generic shop.",
    system: "We built a raw, high-impact brand identity and a minimalist web experience, supported by a targeted content strategy for organic growth.",
    result: "The brand successfully launched with 20,000 targeted followers and achieved a total sell-out on their debut collection drop.",
    image: "/venture.png",
    fullDescription: "LA's apparel market is extremely saturated, so standing out requires more than just a good product—it requires a vibe that people want to be part of. We developed a visual language that's both raw and professional, avoiding the usual fashion cliches. We built a minimalist storefront that puts the focus entirely on the collection's texture and silhouette. Beyond the site, we helped execute a social media strategy that focused on authenticity and community, growing the brand's audience by 20,000 followers in the months leading up to the launch. It's a cohesive identity that gives the brand the credibility it needs to compete at a high level from day one.",
    process: [
      { step: "01 / IDENTITY", detail: "Defining the visual core and voice of the brand through a high-impact style guide." },
      { step: "02 / WEB BUILD", detail: "Developing a custom storefront that prioritizes big imagery and a fast checkout flow." },
      { step: "03 / GROWTH", detail: "Executing a strategic content roadmap that drove +20k organic followers pre-launch." },
      { step: "04 / DROP SUPPPORT", detail: "Providing live technical support during the debut drop to ensure 100% conversion stability." }
    ],
    stats: [
      { label: "Social Audience", value: "+20k" },
      { label: "Sell-out Rate", value: "80%" }
    ]
  },
  {
    id: "catering-service-edmonton",
    displayId: "13",
    title: "Event Catering Platform",
    location: "EDMONTON, AB",
    category: "Web & Hosting",
    year: "2025",
    problem: "A local catering service was losing potential high-value clients because their inquiry process was slow and difficult to manage.",
    system: "We designed and built a streamlined inquiry engine and menu builder to make the booking process effortless for both the client and the team.",
    result: "A faster turnaround time for quotes and a significant increase in confirmed bookings for large corporate events.",
    image: "/catering.png",
    fullDescription: "For a catering business catering to corporate clients, professionalism and speed are everything. We rebuilt their digital presence to be a functional tool for event planners and office managers. We implemented a custom inquiry system that captures all the necessary details upfront, reducing the need for back-and-forth emails. The design is clean and highlights the quality of their food without being distracting. Since moving to our managed hosting, the site is fast, reliable, and handles inquiries instantly. It’s helped them move from being a local favorite to a trusted partner for some of Edmonton’s largest organizations.",
    process: [
      { step: "01 / AUDIT", detail: "Reviewing the old inquiry flow to identify where potential clients were dropping off." },
      { step: "02 / UI/UX", detail: "Designing a clean, menu-focused interface that makes high-volume ordering clear." },
      { step: "03 / DEV", detail: "Building a custom inquiry engine that automates the initial client intake process." },
      { step: "04 / HOSTING", detail: "Deploying on our performance-tuned hosting stack for maximum reliability." }
    ],
    stats: [
      { label: "Lead Quality", value: "+60%" },
      { label: "Booking Conversion", value: "+30%" }
    ]
  }
];
