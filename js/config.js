/* ==========================================================================
   CHOICE PROPERTIES — Client Rebrand (Kochi, Kerala)
   --------------------------------------------------------------------------
   ═══ EDIT THIS FILE TO REBRAND THE SITE FOR A CLIENT ═══
   --------------------------------------------------------------------------
   This is the ONE file you edit to make this site yours. Every piece of
   content on every page — business name, agent, phone, email, address,
   hours, socials, stats, hero copy, ALL property listings, neighborhoods,
   services, process, testimonials, FAQs, footer, SEO tags, map coordinates —
   is driven from the object below.

   HOW TO REBRAND (the 10-minute version — full guide in README.md):

   1.  Change `brand`, `agent`, `contact`, `social` (name, phone, photo…).
   2.  Replace the SVG placeholders in assets/img/ with the client's real
       photos — keep the SAME file names, and nothing else needs to change.
   3.  Update `contact.map.lat` / `contact.map.lng` to the client's office
       coordinates (the map, directions link and JSON-LD update themselves).
   4.  Rewrite the `listings`, `neighborhoods`, `services`, `process`,
       `testimonials` and `faqs` arrays with the client's real content.
   5.  Edit `seo` (titles/descriptions per page) and `seo.siteUrl`.

   RULES:
   - Keep every value a JSON-safe string/number/array/boolean. No functions.
   - Paths are used by js/render.js via data-render="brand.name" etc.
   - Use {{accent}}word{{/accent}} inside hero.headline to wrap one keyword
     in the gradient highlight (remove it entirely if not wanted).
   - After editing, just reload the page — render.js pushes everything into
     the HTML and updates the <head> (title, meta, OG/Twitter, JSON-LD).
   ========================================================================== */

window.SITE_CONFIG = {

  // ── BRAND ────────────────────────────────────────────────────────────────
  brand: {
    name: "Choice Properties",   // Full business name
    shortName: "Choice Properties",        // Short form for tight spaces
    descriptor: "Kochi Real Estate & Property Management", // Small line under the logo
    tagline: "Your trusted property partner in Kochi",
    est: 2015,                             // Founding year (used in kickers)
    logo: "assets/img/logo.svg",           // Logo mark (SVG placeholder)
    logoAlt: "Choice Properties — a key inside a house logo",
    favicon: "assets/img/favicon.svg",
    heroImage: "assets/img/hero-backdrop.svg", // Full-bleed hero artwork
    heroImageAlt: "Illustrated Kochi backwaters at dusk with a home",
    priceRange: "₹40 L - ₹5 Cr+",
  },

  // ── NAVIGATION ───────────────────────────────────────────────────────────
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Listings", href: "listings.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],
  navCta: { label: "Call Now", href: "tel:+919020727773" }, // Pill button on the right

  // ── AGENT ────────────────────────────────────────────────────────────────
  agent: {
    name: "Anas",
    title: "Lead Property Consultant / RERA-Certified",
    initials: "A",
    photo: "assets/img/agent-portrait.svg",
    photoAlt: "Portrait of Anas, Lead Property Consultant at Choice Properties",
    experience: 10,                        // Years of experience
    experienceLabel: "Years in Kochi real estate",
    license: "K-RERA/A-2022-04567",        // License number as shown
    licenseLabel: "Kerala RERA Broker Registration",
    languages: "Malayalam · English · Hindi",
    languagesLabel: "Languages",
    careerSales: "₹150 Cr",                // Career closed volume (display)
    careerSalesLabel: "Career closed volume",
    bioIntro: "Anas has spent ten years matching Kochi's most interesting homes — from Infopark-adjacent apartments to Thrikkakara villas — with the people who belong in them.",
    bio: [
      "Anas started in Kochi real estate in 2015, growing Choice Properties into one of Kakkanad and Thrikkakara's most recommended agencies — one client at a time, one neighborhood at a time. Today the team includes Shameer and Yousaf, consultants who share a single standard: clear documents, honest advice, and service that runs all the way to registration.",
      "His clients include first-time buyers who need every question answered, families relocating from the Gulf who need Kochi decoded in a week, and NRIs in Dubai and Singapore who trust him to buy and manage property sight unseen. He works in Malayalam, English, and Hindi, and the firm has closed more than ₹150 crore in career sales.",
      "When he is not showing homes, Anas is walking the Infopark-Seaport belt with a folder of listings, discovering new projects near Sunrise Hospital, or on the phone with a client in the Gulf — because for him, a home is never just a transaction.",
    ],
    credentials: [
      "Top-rated agency in Kakkanad & Thrikkakara, 29+ five-star reviews",
      "Kerala RERA Registered Broker — K-RERA/A-2022-04567",
      "Certified NRI Property Advisor",
      "Member, CREDAI Kerala",
      "Specialists in Infopark-adjacent apartments & villas",
      "End-to-end service — site visit to registration",
    ],
    timeline: [
      { year: "2015", title: "License & launch", text: "Anas earns his Kerala broker registration and opens Choice Properties in Kakkanad, Kochi." },
      { year: "2018", title: "The Infopark belt", text: "The firm becomes the go-to agency for apartments and villas within minutes of Infopark." },
      { year: "2020", title: "NRI services expand", text: "Choice Properties grows its Gulf-client base with end-to-end POA purchases and rental management." },
      { year: "2022", title: "A team, one standard", text: "Shameer and Yousaf join as consultants, bringing the same document-first standard to every deal." },
      { year: "2024", title: "29+ five-star reviews", text: "Rated among Kakkanad's best on Google, one review at a time." },
      { year: "2026", title: "₹150 Cr and counting", text: "Hundreds of families served across Greater Kochi — and a referral list that keeps growing." },
    ],
  },

  // ── CONTACT ──────────────────────────────────────────────────────────────
  contact: {
    phone: "+919020727773",                // tel: link value (digits only)
    phoneDisplay: "+91 90207 72773",       // As shown on screen
    phoneAria: "Call Choice Properties at +91 90207 72773",
    email: "hello@choiceproperties.example",
    emailAria: "Email Choice Properties at hello@choiceproperties.example",
    address: {
      street: "37, 1457, near Sunrise Hospital, Thrikkakara",
      city: "Kochi",
      region: "Kerala",
      zip: "682030",
      country: "IN",
      full: "37, 1457, near Sunrise Hospital, Thrikkakara, Kochi, Kerala 682030",
    },
    hours: "Mon–Sun · 7:00am – 7:00pm",
    hoursNote: "Open daily — including weekends",
    // Map coordinates — edit lat/lng to re-center the embedded map,
    // the directions link, and the JSON-LD geo block. No API key needed
    // (OpenStreetMap embed).
    map: {
      lat: 9.98654,
      lng: 76.30212,
      zoom: 15,
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=37%2C%201457%2C%20near%20Sunrise%20Hospital%2C%20Thrikkakara%2C%20Kochi%2C%20Kerala%20682030",
      mapTitle: "Map showing Choice Properties near Sunrise Hospital, Thrikkakara, Kochi, Kerala",
    },
    // Contact forms: set formEndpoint to a real URL (Formspree, etc.) to
    // POST submissions there. Leave "" to fall back to a mailto: link —
    // the button is never dead either way.
    formEndpoint: "",
    formSubject: "New inquiry from the Choice Properties website",
    viewingSubject: "Viewing request from the website",
    responseNote: "We respond within two hours during business hours.",
    conciergeNote: "Everything you share is confidential — never sold, never shared. It stays between you and Anas.",
  },

  // ── SOCIAL ───────────────────────────────────────────────────────────────
  social: {
    facebook: "https://www.facebook.com/choicepropertieskochi",
    instagram: "https://www.instagram.com/choicepropertieskochi",
    linkedin: "https://www.linkedin.com/company/choicepropertieskochi",
    twitter: "https://twitter.com/choicepropkochi",
    youtube: "https://www.youtube.com/@choicepropertieskochi",
  },

  // ── CURRENCY / FORMATTING ─────────────────────────────────────────────────
  // Controls how prices are displayed everywhere (cards, hero, modal, marquee).
  // style: "lakh-crore" shows compact Indian units (₹1.25 Cr, ₹85 L);
  //        "full" shows Indian-grouped numbers (₹12,50,000).
  currency: {
    symbol: "₹",
    code: "INR",
    locale: "en-IN",
    style: "lakh-crore",
  },

  // ── STATS (animated counters) ────────────────────────────────────────────
  // value is animated up to the target number; prefix/suffix wrap it.
  stats: [
    { prefix: "₹", value: 150, suffix: "Cr", label: "Closed Volume" },
    { prefix: "",  value: 500, suffix: "+", label: "Homes Sold" },
    { prefix: "",  value: 10,  suffix: "",  label: "Years Experience" },
    { prefix: "",  value: 29,  suffix: "+", label: "Five-Star Reviews" },
  ],

  // ── HERO (homepage) ──────────────────────────────────────────────────────
  hero: {
    kicker: "Choice Properties · Thrikkakara, Kochi · Est. 2015",
    // Wrap ONE keyword in {{accent}}…{{/accent}} for the gradient highlight.
    headline: "Find your place in {{accent}}God's Own Country{{/accent}}.",
    subhead: "Choice Properties pairs ten years of Kochi market intelligence with white-glove service — from first showing to final registration. 500+ families have found their home through Anas and his team.",
    primaryCta: { label: "Browse Listings", href: "listings.html" },
    secondaryCta: { label: "Meet Anas", href: "about.html" },
    phoneBadge: { note: "Call or WhatsApp for a private showing" },
  },

  // ── SEARCH BAR (homepage hero) ───────────────────────────────────────────
  search: {
    title: "Search the Kochi market",
    buttonLabel: "Search Homes",
    statuses: [
      { label: "Buy",  value: "for-sale", active: true },
      { label: "Rent", value: "for-rent", active: false },
      { label: "Sold", value: "sold",     active: false },
    ],
    areas: [
      { label: "Any area", value: "" },
      { label: "Thrikkakara", value: "Thrikkakara" },
      { label: "Kakkanad", value: "Kakkanad" },
      { label: "Kalamassery", value: "Kalamassery" },
      { label: "Edappally", value: "Edappally" },
      { label: "Palarivattom", value: "Palarivattom" },
      { label: "Maradu", value: "Maradu" },
      { label: "Aluva", value: "Aluva" },
      { label: "Fort Kochi", value: "Fort Kochi" },
    ],
    prices: [
      { value: "all",    label: "Any price",         min: null,   max: null },
      { value: "u75",    label: "Under ₹75 L",       min: null,   max: 7500000 },
      { value: "75-150", label: "₹75 L – ₹1.5 Cr",   min: 7500000,  max: 15000000 },
      { value: "150-300", label: "₹1.5 Cr – ₹3 Cr",  min: 15000000, max: 30000000 },
      { value: "300+",   label: "₹3 Cr+",            min: 30000000, max: null },
    ],
  },

  // ── MARQUEE ("Recently Sold" ribbon) ─────────────────────────────────────
  marquee: {
    label: "Recently Sold",
    items: [
      "Villa near Infopark, Kakkanad — ₹2.2 Cr · 4 bd",
      "Thrikkakara Garden Villa — ₹1.9 Cr · 4 bd",
      "Kakkanad Smart City Apt — ₹1.15 Cr · 3 bd",
      "Edappally River View — ₹58 L · 3 bd",
      "Seaport-Airport Rd, Kakkanad — ₹72 L · 3 bd",
      "Tower Rd, Fort Kochi — ₹95 L · 2 bd",
      "Aluva Riverside — ₹45 L · 2 bd",
      "NH Bypass, Edappally — ₹42K/mo · 2 bd",
    ],
  },

  // ── LISTINGS ─────────────────────────────────────────────────────────────
  // One entry per property. `featured: true` puts the home in the homepage
  // bento grid. Images: swap the SVG placeholders in assets/img/ for real
  // photos — keep the same file names. image = hero card shot; gallery =
  // 3 extra shots shown in the detail modal.
  listings: [
    {
      id: "infopark-gate-villa",
      title: "Infopark Gate Villa",
      address: "42 Seaport-Airport Rd, Kakkanad, Kochi, Kerala 682037",
      neighborhood: "Kakkanad",
      status: "For Sale",                    // For Sale | For Rent | Sold
      type: "Villa",                     // House | Condo | Townhome | Villa | Loft
      price: 22000000,
      priceNote: "",                         // e.g. "/mo" for rentals
      beds: 4,
      baths: 4,
      sqft: 3200,
      lot: "7 cents",
      year: 2022,
      image: "assets/img/property-1.svg",
      gallery: [
        "assets/img/property-1-gallery-1.svg",
        "assets/img/property-1-gallery-2.svg",
        "assets/img/property-1-gallery-3.svg",
      ],
      tags: ["Backwater Views", "New Listing", "Smart Home"],
      features: [
        "Gated community five minutes from Infopark",
        "South-facing with backwater breezes",
        "Italian marble flooring & walnut millwork",
        "Modular kitchen with granite counters",
        "Covered parking for two cars",
        "24x7 security with CCTV",
      ],
      description: "A 2022 villa at Kakkanad's IT gateway — minutes from Infopark and the Smart City. Glass walls frame the backwaters, and the great room opens onto a private garden. City energy, water calm.",
      featured: true,
    },
    {
      id: "thrikkakara-garden-villa",
      title: "Thrikkakara Garden Villa",
      address: "Near Sunrise Hospital, Thrikkakara, Kochi, Kerala 682030",
      neighborhood: "Thrikkakara",
      status: "For Sale",
      type: "Villa",
      price: 19000000,
      priceNote: "",
      beds: 4,
      baths: 3.5,
      sqft: 2850,
      lot: "6.5 cents",
      year: 2020,
      image: "assets/img/property-2.svg",
      gallery: [
        "assets/img/property-2-gallery-1.svg",
        "assets/img/property-2-gallery-2.svg",
        "assets/img/property-2-gallery-3.svg",
      ],
      tags: ["Gated", "South-Facing", "CCTV Secured"],
      features: [
        "South-facing garden with rain-tree shade",
        "Modular kitchen with granite counters",
        "Ground-floor guest bedroom",
        "Terracotta roof & cross-ventilated rooms",
        "Two-car carport with driver's quarters",
        "Five minutes to Sunrise Hospital & Seaport road",
      ],
      description: "A 2020 villa on a quiet, tree-lined Thrikkakara lane — south-facing garden, terracotta roof, and the city's best walkability: schools, hospitals, and the Infopark belt all within minutes.",
      featured: true,
    },
    {
      id: "smart-city-apartment",
      title: "Kakkanad Smart City Apartment",
      address: "Infopark Gate, Kakkanad, Kochi, Kerala 682042",
      neighborhood: "Kakkanad",
      status: "For Sale",
      type: "Apartment",
      price: 11500000,
      priceNote: "",
      beds: 3,
      baths: 2,
      sqft: 1350,
      lot: "—",
      year: 2021,
      image: "assets/img/property-3.svg",
      gallery: [
        "assets/img/property-3-gallery-1.svg",
        "assets/img/property-3-gallery-2.svg",
        "assets/img/property-3-gallery-3.svg",
      ],
      tags: ["Gated Community", "NRI Friendly", "Near Infopark"],
      features: [
        "Five minutes from Infopark & the Smart City",
        "Rent-ready — ideal for NRI landlords",
        "Solar water heating & rainwater harvesting",
        "Residents' gym & party hall",
        "Three-car parking",
        "24x7 security with CCTV",
      ],
      description: "A three-bedroom apartment at Kakkanad's IT gateway — minutes from Infopark and the Smart City. Rent-ready, NRI-friendly, and priced to deliver a rental yield that makes investors pay attention.",
      featured: true,
    },
    {
      id: "edappally-river-view",
      title: "Edappally River View Residences",
      address: "12 NH Bypass Rd, Edappally, Kochi, Kerala 682024",
      neighborhood: "Edappally",
      status: "For Sale",
      type: "Apartment",
      price: 5800000,
      priceNote: "",
      beds: 3,
      baths: 2,
      sqft: 1250,
      lot: "—",
      year: 2019,
      image: "assets/img/property-4.svg",
      gallery: [
        "assets/img/property-4-gallery-1.svg",
        "assets/img/property-4-gallery-2.svg",
        "assets/img/property-4-gallery-3.svg",
      ],
      tags: ["Value Buy", "River View", "Near Lulu Mall"],
      features: [
        "Three-bedroom flat with river view",
        "West-facing for the evening breeze",
        "Fully tiled with modular kitchen",
        "Residents' gym & party hall",
        "Five minutes to Lulu Mall & metro",
        "Loan-ready documents, resale-clear",
      ],
      description: "A bright three-bedroom apartment off the NH Bypass with river views, five minutes from Lulu Mall and the metro. Perfect first home or rental — priced to move.",
      featured: false,
    },
    {
      id: "kalamassery-smart-loft",
      title: "Kalamassery Smart Loft",
      address: "8/34 NH 544, Kalamassery, Kochi, Kerala 682033",
      neighborhood: "Kalamassery",
      status: "For Rent",
      type: "Loft",
      price: 38000,
      priceNote: "/mo",
      beds: 2,
      baths: 2,
      sqft: 1050,
      lot: "—",
      year: 2018,
      image: "assets/img/property-5.svg",
      gallery: [
        "assets/img/property-5-gallery-1.svg",
        "assets/img/property-5-gallery-2.svg",
        "assets/img/property-5-gallery-3.svg",
      ],
      tags: ["Furnished", "Pet Friendly", "Prime Location"],
      features: [
        "Fully furnished with AC in all rooms",
        "Open-plan kitchen with breakfast bar",
        "Gated community with pool & gym",
        "Covered parking included",
        "Two minutes to Kalamassery junction",
        "One-month security deposit",
      ],
      description: "A furnished two-bedroom loft at Kalamassery's busiest corner — walk to the metro, cafés, and the city's main junctions. Ideal for expats and young professionals.",
      featured: false,
    },
    {
      id: "fort-kochi-heritage-house",
      title: "Fort Kochi Heritage House",
      address: "24 Tower Rd, Fort Kochi, Kochi, Kerala 682001",
      neighborhood: "Fort Kochi",
      status: "For Sale",
      type: "House",
      price: 8500000,
      priceNote: "",
      beds: 3,
      baths: 2.5,
      sqft: 1800,
      lot: "4.2 cents",
      year: 1965,
      image: "assets/img/property-6.svg",
      gallery: [
        "assets/img/property-6-gallery-1.svg",
        "assets/img/property-6-gallery-2.svg",
        "assets/img/property-6-gallery-3.svg",
      ],
      tags: ["Heritage", "Renovated", "Homestay Potential"],
      features: [
        "Teak-framed heritage home, renovated 2022",
        "Verandah facing the Chinese fishing nets",
        "High ceilings with original teak rafters",
        "Modern kitchen & bathrooms behind the facade",
        "300m from St Francis Church & the beach",
        "Licensed homestay potential",
      ],
      description: "A 1965 teak-framed home in Fort Kochi's heritage heart — verandah mornings under the Chinese fishing nets, original rafters above modern systems, and homestay potential the whole street talks about.",
      featured: false,
    },
    {
      id: "maradu-lakeview-townhome",
      title: "Maradu Lakeview Townhome",
      address: "5 Maradu Waterfront Rd, Maradu, Kochi, Kerala 682304",
      neighborhood: "Maradu",
      status: "For Sale",
      type: "Townhome",
      price: 12000000,
      priceNote: "",
      beds: 3,
      baths: 3,
      sqft: 1950,
      lot: "3.5 cents",
      year: 2017,
      image: "assets/img/property-7.svg",
      gallery: [
        "assets/img/property-7-gallery-1.svg",
        "assets/img/property-7-gallery-2.svg",
        "assets/img/property-7-gallery-3.svg",
      ],
      tags: ["Corner Unit", "Gated", "Canal View"],
      features: [
        "Corner townhome with canal-side garden",
        "Three floors with a private terrace",
        "Individual sit-outs on every floor",
        "Gated community with children's play area",
        "Ten minutes to the metro & NH Bypass",
        "Waterfront walkway at your gate",
      ],
      description: "A corner townhome by the Maradu canal — three floors, private terrace, and a gated waterfront walkway at your gate. Kerala living with all of Kochi's junctions a short hop away.",
      featured: false,
    },
    {
      id: "aluva-riverside-estate",
      title: "Aluva Riverside Estate",
      address: "Hill Palace Rd, Aluva, Kochi, Kerala 683101",
      neighborhood: "Aluva",
      status: "Sold",
      type: "Villa",
      price: 24500000,
      priceNote: "",
      beds: 5,
      baths: 5.5,
      sqft: 4200,
      lot: "12 cents",
      year: 2016,
      image: "assets/img/property-8.svg",
      gallery: [
        "assets/img/property-8-gallery-1.svg",
        "assets/img/property-8-gallery-2.svg",
        "assets/img/property-8-gallery-3.svg",
      ],
      tags: ["Waterfront", "Sold in 11 Days", "River Frontage"],
      features: [
        "Private river frontage with jetty",
        "Gated estate near Aluva temple town",
        "Resort pool & landscaped courtyard",
        "Primary wing with puja balcony",
        "Staff quarters & separate kitchen",
        "Sold in 11 days at full asking",
      ],
      description: "This riverside estate in Aluva sold in eleven days — proof that the right home, priced right, moves fast in Kochi's temple-town belt.",
      featured: false,
    },
  ],

  // ── NEIGHBORHOODS ────────────────────────────────────────────────────────
  neighborhoods: [
    { name: "Thrikkakara", tagline: "Sunrise Hospital belt, Kochi's family heartland", avg: "₹1.2 Cr avg. sale", image: "assets/img/neighborhood-barton.svg" },
    { name: "Kakkanad", tagline: "Infopark's gateway, Kochi's fastest-growing address", avg: "₹85 L avg. sale", image: "assets/img/neighborhood-zilker.svg" },
    { name: "Maradu", tagline: "Waterfront living by the NH Bypass", avg: "₹1.5 Cr avg. sale", image: "assets/img/neighborhood-tarrytown.svg" },
    { name: "Aluva", tagline: "River-town tranquillity, airport minutes away", avg: "₹90 L avg. sale", image: "assets/img/neighborhood-mueller.svg" },
  ],

  // ── SERVICES ─────────────────────────────────────────────────────────────
  services: [
    {
      title: "Buy with Us",
      blurb: "Skip the guesswork. We decode the Kochi market so you can move with confidence — and often beat other buyers to the table.",
      bullets: [
        "Neighborhood fit analysis & school research (CBSE, ICSE & Kerala syllabus)",
        "Early access to off-market & pre-launch listings",
        "Negotiation built on real registered-deal data",
        "Preferred banks, inspectors & legal counsel",
      ],
    },
    {
      title: "Sell with Us",
      blurb: "Presentation, pricing, and promotion done right — so your home sells for what it's worth, in the time it deserves.",
      bullets: [
        "Staging & professional photography included",
        "Data-backed pricing from registered-deal data",
        "Targeted digital & NRI-network marketing",
        "Average 24 days to accepted offer",
      ],
    },
    {
      title: "Rentals",
      blurb: "Vetted tenants, sound leases, and steady income for owners — with white-glove placement for renters.",
      bullets: [
        "Thorough tenant screening & KYC verification",
        "Lease registration & renewals",
        "Property care coordination",
        "Market-rate rent guidance",
      ],
    },
    {
      title: "NRI Property Services",
      blurb: "Buy, sell, and manage Kerala property from anywhere in the world — with full power-of-attorney handling and Gulf-friendly service.",
      bullets: [
        "End-to-end POA purchase & sale handling",
        "Remote viewing via video walkthroughs",
        "Rental management & repatriation guidance",
        "RBI, tax & remittance advisory with CA partners",
      ],
    },
    {
      title: "Land & Investment",
      blurb: "Treat land like the asset it is. We source verified plots, model yields, and build portfolios that perform.",
      bullets: [
        "Verified land titles & encumbrance checks",
        "Plot & land-bank opportunities across Ernakulam",
        "ROI & rental-yield modeling",
        "Portfolio reviews & rebalancing",
      ],
    },
  ],

  // ── PROCESS (4 steps) ────────────────────────────────────────────────────
  process: [
    { title: "Consult", text: "We start with your goals, timeline, and budget — no jargon, no pressure." },
    { title: "Search", text: "Curated showings and early access to listings that actually fit the brief." },
    { title: "Negotiate", text: "Registered-deal data and calm, expert negotiation on your side of the table." },
    { title: "Close", text: "From encumbrance checks to registration, we manage every detail to a smooth closing." },
  ],

  // ── TESTIMONIALS ─────────────────────────────────────────────────────────
  testimonials: [
    {
      quote: "Recently purchased a stunning villa with Choice Properties. Their hands-on approach went beyond property selection, crucially assisting in securing a home loan. Appreciate Shameer and Anas for their practical, down-to-earth support.",
      name: "Aiswarya",
      role: "Bought a villa in Kakkanad",
      location: "Kochi, Kerala",
      stars: 5,
      home: "Bought · Kakkanad",
    },
    {
      quote: "We coincidentally met Mr. Anas and found the right choice just 1.5 kms from Infopark. He handled everything from the first showing to the final registration — truly a smooth process.",
      name: "Renu",
      role: "Bought near Infopark",
      location: "Kakkanad, Kochi",
      stars: 5,
      home: "Bought · Kakkanad",
    },
    {
      quote: "Mr. Anas was extremely helpful in closing the deal with the seller. He coordinated everything so well that we closed in just three weeks — documents, loans, registration, all of it.",
      name: "Neenu",
      role: "Closed in 3 weeks",
      location: "Kochi, Kerala",
      stars: 5,
      home: "Bought · Thrikkakara",
    },
    {
      quote: "I can highly recommend Choice Properties as an agent to buy your next home. Very professional, clear communication, and a thorough knowledge of the housing and real estate market in the Ernakulam area.",
      name: "Mmk",
      role: "First-time buyer",
      location: "Ernakulam, Kerala",
      stars: 5,
      home: "Bought · Edappally",
    },
    {
      quote: "Awesome people. Bought my flat through them and they did first-to-last all the documentation. As a Gulf-based buyer, having a team that manages everything remotely was a lifesaver.",
      name: "Hambal",
      role: "NRI buyer, flat in Kakkanad",
      location: "Dubai, UAE",
      stars: 5,
      home: "Bought · Kakkanad",
    },
    {
      quote: "It was January 2017 when I met Mr. Anas for a flat near Infopark. The flat search ended in just half a day — the collection of properties they carry is superb, and the service is sincere.",
      name: "Rishi",
      role: "Bought near Infopark",
      location: "Kochi, Kerala",
      stars: 5,
      home: "Bought · Kakkanad",
    },
  ],

  // ── FAQs ─────────────────────────────────────────────────────────────────
  faqs: [
    {
      q: "How do you charge — what's your brokerage commission?",
      a: "Sellers pay a brokerage fee that's agreed upfront and written into the listing agreement — most Kochi listings land between 1% and 2%. Buyers generally pay no brokerage directly; the seller's side covers it. We'll walk you through the numbers before we ever sign anything.",
    },
    {
      q: "Is this project RERA-registered? How do I verify?",
      a: "Every new project we list is registered under the Kerala RERA Act, and the registration number appears in the listing documents. You can verify any project on the Kerala RERA portal (rera.kerala.gov.in) by its registration number — we'll gladly show you the certificate at the first meeting.",
    },
    {
      q: "How do you verify land title and encumbrance?",
      a: "Before we market a property, we run a full title search and obtain an encumbrance certificate from the Sub Registrar, plus a survey sketch where needed. For resale homes we also confirm land tax receipts and that utilities are cleared. You get the complete due-diligence file with your offer.",
    },
    {
      q: "I'm an NRI. Can I buy property in Kerala?",
      a: "Yes — Indian citizens living abroad can buy residential property freely. You'll need your PAN card, an NRE/NRO account for payments, and a power of attorney (which we can arrange through the Indian consulate) if you can't be here in person. We handle the POA registration, remote site visits, and the full purchase on your behalf.",
    },
    {
      q: "What are the stamp duty and registration charges in Kerala?",
      a: "On a typical Kochi purchase you pay roughly 7–8% stamp duty on the market value (rates are lower for women and for newly constructed homes) plus a 2% registration fee. We'll give you an exact estimate before you sign anything — no surprises at the Sub Registrar's office.",
    },
    {
      q: "How long does it take to sell my home?",
      a: "Well-priced, well-presented homes in Kochi's current market typically go under agreement within 2–6 weeks. Our average is 24 days to an accepted offer. We'll give you a realistic timeline after the first walkthrough of your home.",
    },
    {
      q: "Which areas do you serve?",
      a: "Kochi and Greater Kochi: Thrikkakara, Kakkanad, Kalamassery, Edappally, Palarivattom, Maradu, Aluva, and Fort Kochi — plus the wider Ernakulam district when the right property comes up.",
    },
  ],

  // ── FILTER / SORT OPTIONS (listings page) ────────────────────────────────
  filters: {
    sortOptions: [
      { value: "featured", label: "Featured" },
      { value: "price-asc", label: "Price: Low to High" },
      { value: "price-desc", label: "Price: High to Low" },
      { value: "beds-desc", label: "Most Bedrooms" },
      { value: "sqft-desc", label: "Largest Square Footage" },
      { value: "year-desc", label: "Newest Built" },
    ],
    bedsOptions: [
      { label: "Any beds", min: 0 },
      { label: "2+ beds", min: 2 },
      { label: "3+ beds", min: 3 },
      { label: "4+ beds", min: 4 },
      { label: "5+ beds", min: 5 },
    ],
  },

  // ── CTA BANNER ───────────────────────────────────────────────────────────
  cta: {
    eyebrow: "List with us",
    title: "Ready to find your forever address?",
    text: "Call Anas for a no-pressure conversation about your next move — buying, selling, or renting. Every conversation starts with listening.",
    copy: "Homes Choice Properties has listed in the last 24 months sell in a median of 11 days at 98.5% of asking. Get a free, no-obligation valuation.",
    buttonLabel: "Call +91 90207 72773",
    buttonNote: "Average response time: 2 hours",
    primaryLabel: "Get My Free Valuation",
    phoneLabel: "Call Anas directly",
  },

  // ── FOOTER ───────────────────────────────────────────────────────────────
  footer: {
    blurb: "An independent Kochi real estate & property management firm since 2015. Anas and his team — Shameer and Yousaf — pair deep market intelligence with white-glove service for buyers, sellers, renters, and investors across Kochi and Greater Kochi.",
    quickLinksHeading: "Explore",
    contactHeading: "Get in Touch",
    hoursHeading: "Office Hours",
    hours: "Mon–Sun · 7:00am – 7:00pm",
    newsletterHeading: "Market Notes",
    newsletterText: "One email a month: new listings, sold prices, and honest Kochi market analysis.",
    newsletterPlaceholder: "Your email address",
    newsletterButton: "Subscribe",
    newsletterSuccess: "You're on the list — see you next month.",
    disclaimer: "All information provided is deemed reliable but not guaranteed — property details should be independently verified. Anas, Lead Property Consultant · Kerala RERA Registration K-RERA/A-2022-04567. This is a sample template site.",
    legalLinks: ["Privacy Policy", "Terms of Use", "Accessibility"],
    // {year} is replaced automatically with the current year.
    copyright: "© {year} Choice Properties. All rights reserved.",
  },

  // ── SECTION HEADINGS (eyebrow / title / lead per section) ────────────────
  sections: {
    featured: {
      eyebrow: "Featured Listings",
      title: "This week's handpicked homes",
      lead: "Three standout properties across Kochi — each one vetted, staged, and ready for you.",
      viewAll: "View all 8 listings",
    },
    aboutPreview: {
      eyebrow: "Meet Your Consultant",
      title: "Ten years in, still treating every home like it's my own",
      lead: "Anas is a lead property consultant, a ₹150 Cr closer, and a believer that the right home changes the way you live.",
      ctaLabel: "Read Anas's full story",
    },
    services: {
      eyebrow: "What We Do",
      title: "Full-service representation, start to finish",
      lead: "Buying, selling, renting, investing, or NRI care — one team, one standard of care.",
    },
    neighborhoods: {
      eyebrow: "Where We Work",
      title: "Kochi neighborhoods we know best",
      lead: "Four corners of the market, mapped street by street.",
    },
    process: {
      eyebrow: "How It Works",
      title: "Four steps to your new address",
      lead: "A calm, proven process — so the biggest purchase of your life never feels overwhelming.",
    },
    testimonials: {
      eyebrow: "Client Stories",
      title: "500+ families, one standard",
      lead: "A few of the people who trusted us with their biggest decision.",
    },
    listings: {
      eyebrow: "The Collection",
      title: "Every listing we're marketing right now",
      lead: "Eight properties across Kochi — filter by status, type, price, or bedrooms.",
      resultsLabel: "homes",
      noResults: "No homes match those filters — try widening your search.",
      clearFilters: "Clear all filters",
      note: "Data current as of the most recent market report. Prices and availability change fast in Kochi — everything here is updated within one business day.",
      viewingSubmit: "Request Viewing",
    },
    about: {
      eyebrow: "About Anas",
      title: "The consultant behind the key",
      lead: "Ten years, 500+ closings, and one promise: your home is never just a transaction.",
    },
    story: {
      eyebrow: "His Story",
      title: "From Kakkanad to Kochi's most trusted key",
      lead: "A practice built the slow way — one client, one neighborhood at a time.",
    },
    credentials: {
      eyebrow: "Credentials",
      title: "Proof, not promises",
      lead: "A short list of the markers that matter in this business.",
    },
    timeline: {
      eyebrow: "Milestones",
      title: "Ten years, milestone by milestone",
      lead: "The road from a solo license to ₹150 Cr in career sales.",
    },
    servicesRecap: {
      eyebrow: "What We Do",
      title: "The same white-glove team, five ways",
      lead: "Buying, selling, renting, investing, or NRI care — one standard of care.",
    },
    aboutTestimonials: {
      eyebrow: "Client Stories",
      title: "What clients say about working with Anas",
      lead: "The best marketing is a client who tells the next client.",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Let's find your next address",
      lead: "Call, email, or stop by — we answer within two hours during business hours.",
    },
    form: {
      eyebrow: "Concierge",
      title: "Tell us about your move",
      lead: "Share a few details and we'll get back to you with next steps — personally, and in confidence.",
    },
    map: {
      eyebrow: "Find Us",
      title: "In the heart of Thrikkakara",
      lead: "Near Sunrise Hospital, minutes from Infopark — coffee's on us.",
    },
    faq: {
      eyebrow: "Common Questions",
      title: "Everything buyers and sellers ask us",
      lead: "Straight answers to the questions we hear most.",
    },
  },

  // ── SEO ──────────────────────────────────────────────────────────────────
  // Every page gets its own <title>, meta description/keywords, canonical,
  // Open Graph and Twitter tags, plus JSON-LD — all injected by render.js.
  // Use {brand} {agent} and {phone} tokens here — they resolve to the
  // brand.name / agent.name / contact.phoneDisplay values above, so a rebrand
  // never leaves stale names in your SEO tags.
  seo: {
    siteUrl: "https://www.choiceproperties.example",
    ogImage: "assets/img/hero-backdrop.svg",
    author: "{brand} — {agent}",
    pages: {
      index: {
        title: "{brand} | Kochi Real Estate Agent {agent}",
        description: "{brand} — Kochi's trusted real estate & property management firm. Browse curated apartments, villas and rentals across Thrikkakara, Kakkanad, Maradu & beyond. Est. 2015, ₹150 Cr closed.",
        keywords: "Kochi real estate, Kochi homes for sale, Thrikkakara properties, Kakkanad villas, Infopark apartments, Maradu waterfront, Kerala real estate",
        ogTitle: "{brand} — Find the home that feels like coming home",
        ogDescription: "Kochi's trusted real estate & property management firm. 500+ homes sold, ₹150 Cr closed, est. 2015.",
      },
      listings: {
        title: "Homes for Sale in Kochi, Kerala | {brand}",
        description: "Browse curated listings across Thrikkakara, Kakkanad, Kalamassery, Edappally, Palarivattom, Maradu, Aluva and Fort Kochi — apartments, villas, townhomes, houses and lofts.",
        keywords: "Kochi homes for sale, Kochi real estate listings, Thrikkakara apartments, Kakkanad villas, Infopark apartments, Kerala property",
        ogTitle: "Homes for Sale in Kochi, Kerala | {brand}",
        ogDescription: "Eight curated Kochi listings — apartments, villas, townhomes and lofts from ₹58 L.",
      },
      about: {
        title: "{agent} — Lead Property Consultant | {brand}",
        description: "Meet {agent}: 10 years, 500+ homes sold, ₹150 Cr in career volume. Lead Property Consultant at {brand} in Kochi, Kerala. RERA registered K-RERA/A-2022-04567.",
        keywords: "Anas Kochi broker, Kochi real estate agent, Choice Properties, Kerala RERA broker, NRI property advisor Kochi",
        ogTitle: "{agent} — Lead Property Consultant | {brand}",
        ogDescription: "10 years, 500+ homes sold, ₹150 Cr in career volume. Meet Kochi's {agent}.",
      },
      contact: {
        title: "Contact {brand} | Kochi Real Estate | {phone}",
        description: "Call, email, or visit {brand} at near Sunrise Hospital, Thrikkakara, Kochi, Kerala 682030. Mon–Sun 7:00am–7:00pm. Map, directions and FAQ.",
        keywords: "contact Kochi realtor, Choice Properties contact, Kochi real estate office, Thrikkakara broker",
        ogTitle: "Contact {brand} | {phone}",
        ogDescription: "Call, email, or visit us near Sunrise Hospital, Thrikkakara, Kochi. We answer within two hours.",
      },
    },
  },
};
