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
    location: "CALGARY, AB",
    category: "Branding, Web & Hosting",
    year: "2025",
    problem: "An established cafe had a dated, non-mobile-friendly site and a visual identity that didn't match the quality of their product, making it difficult for newcomers to find them or view the menu.",
    system: "We completely refreshed their branding and redesigned the digital experience, focusing on a mobile-first menu and intentional photography, all backed by our managed hosting for zero downtime.",
    result: "Increased foot traffic and a 40% rise in mobile menu views within the first month of launch.",
    image: "/cafemenu.png",
    fullDescription: "This one was all about helping a local spot feel as good online as it does when you walk through the doors. Their old site and branding were really falling behind, so we tightened up their whole look to match the high-quality coffee they're serving every day. We stripped away the clutter and put the focus exactly where it belongs: the food and the location. We worked with them on some honest photography that doesn't feel like stock images, and built a menu that's actually easy to read on a small screen. It's now hosted on our managed service, so it stays fast and reliable even when they get a weekend rush. It's been great to see more new faces showing up at the cafe because they finally found the menu properly online.",
    process: [
      { step: "01 / AUDIT", detail: "Figuring out exactly where people were getting stuck on the old site." },
      { step: "02 / VISUAL RESET", detail: "Coming up with a look that matches the vibe and personality of the physical cafe." },
      { step: "03 / MOBILE-FIRST BUILD", detail: "Developing a menu that's lightweight and actually works when you're browsing on the go." },
      { step: "04 / HOSTING SETUP", detail: "Moving them over to our managed hosting so they never have to think about 'tech stuff' again." }
    ],
    stats: [
      { label: "Mobile Menu Views", value: "+42%" },
      { label: "Bounce Rate", value: "-35%" }
    ]
  }
];
