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
      { step: "02 / SCOPING", detail: "Architecting a scalable social media roadmap, establishing content pillars, and structuring high-impact product drops." },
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
    id: "portfolio-website",
    displayId: "02",
    title: "Portfolio Website Build",
    location: "NORTH AMERICA",
    category: "Website Developing",
    year: "2024",
    problem: "Their old site was a mess—slow to load and hard to navigate on a phone. It was putting off potential clients.",
    system: "We built a simple, fast-loading site that looks great on any screen. We cut all the fluff and focused on their best work.",
    result: "The site is now their best salesperson. It's easy for people to find what they need and book a session in seconds.",
    image: "/placeholder_black.png",
    fullDescription: "For this North American based creative studio, we needed a digital home that functioned as cleanly as their physical office. The goal was to eliminate 'website fatigue' by using a brutalist, grid-based approach. The site is optimized for one thing: showcasing work without distractions. Every interaction is designed to feel heavy and intentional, reinforcing the client's position as a serious player in the architectural space.",
    process: [
      { step: "01 / DISCOVERY", detail: "A direct consultation to dive into the project goals and functional requirements." },
      { step: "02 / SCOPING", detail: "Providing a transparent estimate of costs and a structured timeline for the project." },
      { step: "03 / DRAFTING", detail: "Building a functional skeleton to explore the layout and ensure the design direction matches the vision." },
      { step: "04 / PRECISION", detail: "Finalizing every detail for launch, delivering a clean, professional system ready for customers." }
    ],
    stats: [
      { label: "Load Time", value: "0.4s" },
      { label: "Mobile Traffic", value: "62%" },
      { label: "Conv. Rate", value: "+12%" }
    ]
  },


  {
    id: "social-content",
    displayId: "03",
    title: "Social Content Series",
    location: "NORTH AMERICA",
    category: "Graphic Design / UGC",
    year: "2025",
    problem: "They were struggling to keep up with their social feed. Their posts felt random and didn't really show off their products well.",
    system: "We created a series of custom templates and a UGC strategy that makes their feed look professional and organized.",
    result: "Engagement on their posts has doubled. They now have a consistent look that people recognize as soon as they scroll past.",
    image: "/placeholder_black.png",
    fullDescription: "Consistent visibility is the lifeblood of modern brands. For this North American based retailer, we developed a monthly content engine. Instead of one-off posts, we created a design language that works across reels, carousels, and stories. This wasn't just about pretty pictures; it was about building a recognizable digital storefront that users actually want to follow. We also integrated a UGC framework to leverage social proof effectively.",
    process: [
      { step: "01 / DISCOVERY", detail: "A direct consultation to dive into the project goals and functional requirements." },
      { step: "02 / SCOPING", detail: "Providing a transparent estimate of costs and a structured timeline for the project." },
      { step: "03 / DRAFTING", detail: "Building a functional skeleton to explore the layout and ensure the design direction matches the vision." },
      { step: "04 / PRECISION", detail: "Finalizing every detail for launch, delivering a clean, professional system ready for customers." }
    ],
    stats: [
      { label: "Followers", value: "+2.4k" },
      { label: "Reach", value: "+110%" },
      { label: "Saves", value: "850+" }
    ]
  }
];
