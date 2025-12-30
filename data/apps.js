// data/apps.js
module.exports = [
  // Healthcare & Diagnostics
  {
    id: "dr-epidermis",
    title: "Dr. Epidermis",
    category: "Healthcare & Diagnostics",
    tags: ["AI", "TensorFlow", "Microservices"],
    description:
      "AI skin diagnosis (triage + 8-class), treatment guidance, and geolocated clinic/doctor suggestions.",
    emphasis: "Microservices prediction backend with dynamic model loading.",
    kpis: [
      { value: "3+8 cls", label: "Triage + Specialist" },
      { value: "80.2%", label: "Val. Accuracy (8-cls)" },
      { value: "Top-3", label: "Prediction Breakdown" },
    ],
    linkUrl: "",
    linkText: "",
    image: "/dr-epidermis.png",
    featured: true,
  },

  // Creative & Media
  {
    id: "covercraft",
    title: "Covercraft",
    category: "Creative & Media",
    tags: ["Music", "AI", "Next.js"],
    description:
      "AI music studio: lyrics, rhyme prediction, album-art upscaling, and sheet-music transcription.",
    kpis: [
      { value: "Lyrics+Predict", label: "Dual Modes" },
      { value: "FAL+DeepAI", label: "Image/Upscale" },
      { value: "T2V", label: "Task Pipeline" },
    ],
    image: "/covercraft.png",
  },

  {
    id: "soundscapes-chill",
    title: "Soundscapes & Chill",
    category: "Creative & Media",
    tags: ["Mobile", "React Native"],
    description: "Relaxation & focus app.",
    kpis: [
      { value: "Live", label: "Google Play" },
      { value: "RN/Expo", label: "Stack" },
    ],
    linkUrl:
      "https://play.google.com/store/apps/details?id=com.jaytranberg.soundscapeschill",
    linkText: "Get it on Google Play",
    image: "/soundscapes.png",
  },

  {
    id: "historically-accurate",
    title: "Historically Accurate",
    category: "Creative & Media",
    tags: ["Images", "GenAI"],
    description:
      "Photoreal historical imagery with advanced prompting and post-processing (FAL AI).",
    kpis: [
      { value: "FAL", label: "Gen Engine" },
      { value: "Auto", label: "Upscale Pass" },
    ],
    image: "/historically-accurate.png",
  },

  {
    id: "tour-de-force",
    title: "Tour de Force (JamBand)",
    category: "Creative & Media",
    tags: ["Realtime", "Media"],
    description:
      "Realtime collab & streaming for live performance; Web3 ticketing/collectibles planned.",
    kpis: [
      { value: "RTC", label: "Collab" },
      { value: "Web3", label: "Tickets (Planned)" },
    ],
    image: "/tour-de-force.png",
  },

  {
    id: "the-interviewer",
    title: "The Interviewer",
    category: "Creative & Media",
    tags: ["AI", "Hiring"],
    description:
      "Scripted AI interviewer that runs consistent, bias-aware hiring flows.",
    kpis: [
      { value: "Scripted", label: "Sequence" },
      { value: "Bias-Guard", label: "Controls" },
    ],
    image: "/the-interviewer.png",
  },

  {
  id: "the-real-mystery",
  title: "The Real Mystery",
  category: "Media & Community",
  tags: ["Poll Share", "Interactive", "Web"],
  description:
    "Interactive Canadian poll-share mixer built for clean on-screen visuals and real discussion.",
  kpis: [
    { value: "Live", label: "Deployed" },
    { value: "100%", label: "Hard-Constrained" },
  ],
  image: "/the-real-mystery.png",
},
// {
//   id: "app-intelligence-site",
//   title: "App Intelligence Website",
//   category: "Brand & Web",
//   tags: ["Landing", "Portfolio", "Conversion"],
//   description:
//     "Agency-style site for showcasing products, capabilities, and inbound leads for custom builds.",
//   kpis: [
//     { value: "React", label: "Frontend" },
//     { value: "Netlify", label: "Hosting" },
//   ],
//   image: "/app-intelligence.png",
// },
// {
//   id: "contact-hub",
//   title: "Contact Hub",
//   category: "Brand & Web",
//   tags: ["Contact", "Leads", "Forms"],
//   description:
//     "Clean contact experience with inquiry routing, validation, and a simple lead capture flow.",
//   kpis: [
//     { value: "Forms", label: "Lead Capture" },
//     { value: "Clean", label: "UX" },
//   ],
//   image: "/contact-hub.png",
// },



  // SaaS & Productivity
  {
    id: "color-mixer-pro",
    title: "Color Mixer Pro",
    category: "SaaS & Productivity",
    tags: ["SaaS", "Stripe", "Design"],
    description:
      "AI palette SaaS with Stripe subscriptions, exportable branding kits, and team sharing.",
    kpis: [
      { value: "Live", label: "Status" },
      { value: "Stripe", label: "Billing" },
    ],
    image: "/color-mixer-pro.png",
  },
  {
    id: "technician",
    title: "Technician",
    category: "SaaS & Productivity",
    tags: ["SaaS", "Dashboards", "Workflows"],
    description:
      "Gamified client-retention platform for automotive service businesses: role-based dashboards for techs, advisors, admins, and customers.",
    emphasis:
      "Designed to reduce friction, improve follow-through, and make service workflows measurable.",
    kpis: [
      { value: "4 Roles", label: "Dashboards" },
      { value: "QR", label: "Fast Check-In" },
      { value: "Metrics", label: "Retention Signals" },
    ],
    linkUrl: "",
    linkText: "",
    image: "/technician.png",
    featured: true,
  },
  {
    id: "vidocq",
    title: "Vidocq",
    category: "SaaS & Productivity",
    tags: ["Failure Analysis", "AI", "Testing", "Systems"],
    description:
      "Failure-first analysis platform for testing software, APIs, and AI systems by intentionally provoking edge cases, timing faults, and misuse.",
    emphasis:
      "Designed to surface failure modes before users do — stress, break, investigate, learn.",
    kpis: [
      { value: "Fail-First", label: "Methodology" },
      { value: "Edge-Cases", label: "Focus" },
      { value: "Signals", label: "Diagnostics" },
    ],
    linkUrl: "",
    linkText: "",
    image: "/vidocq.png",
    featured: true,
  },

  {
    id: "in-and-out-app",
    title: "The In and Out App",
    category: "SaaS & Productivity",
    tags: ["SaaS", "Node", "MongoDB"],
    description: "Asset & logistics tracker for teams.",
    kpis: [
      { value: "JWT", label: "Auth" },
      { value: "QR", label: "Check-In/Out" },
    ],
    linkUrl: "https://theinandoutapp.com/",
    linkText: "Available as a SaaS",
    image: "/in-and-out.png",
  },

  {
    id: "travel-checklist-plus",
    title: "Travel Checklist Plus",
    category: "SaaS & Productivity",
    tags: ["PWA", "Mobile"],
    description:
      "Smart packing lists, reminders, and offline-first storage — Google Play closed testing.",
    kpis: [
      { value: "Closed", label: "Play Testing" },
      { value: "Offline", label: "Storage" },
    ],
    image: "/travel-checklist.png",
  },

  //   {
  //     id: "wall-st-portal",
  //     title: "Wall ST. Portal",
  //     category: "SaaS & Productivity",
  //     tags: ["SaaS", "Docs", "Microservices"],
  //     description: "Property management suite: tenant portals, secure document center, mailroom, admin dashboards.",
  //     kpis: [
  //       { value: "Multi-App", label: "Suite" },
  //       { value: "Docs", label: "Center" },
  //     ],
  //     image: "/wall-st.png",
  //   },

  {
    id: "tenant-portal",
    title: "Tenant Portal",
    category: "SaaS & Productivity",
    tags: ["Docs", "Web"],
    description:
      "Share paperwork and communications with tenants (integrates with Wall ST. Portal).",
    kpis: [
      { value: "Linked", label: "Wall ST." },
      { value: "Secure", label: "Exchange" },
    ],
    image: "/tenant-portal.png",
  },

  {
    id: "detective-screen-grabber",
    title: "Detective Screen Grabber",
    category: "SaaS & Productivity",
    tags: ["Automation", "Web"],
    description:
      "Screenshot → template builder for content and ads; repeatable capture and layouts.",
    kpis: [
      { value: "Templated", label: "Outputs" },
      { value: "Repeatable", label: "Flows" },
    ],
    image: "/screen-grabber.png",
  },

  // Civic & Public Interest Tools
  {
    id: "poll-share",
    title: "Poll-Share",
    category: "Civic & Public Interest Tools",
    tags: ["Data Viz", "Web", "Interactive"],
    description:
      "Broadcast-friendly poll share mixer: interactive sliders constrained to 100%, designed for clean on-screen use and fast discussion.",
    emphasis: "Built and shipped same-day.",
    kpis: [
      { value: "100%", label: "Hard Constraint" },
      { value: "Mobile", label: "First UI" },
      { value: "Live", label: "Netlify Deploy" },
    ],
    linkUrl: "https://the-national-telegraph-poll-share.netlify.app/",
    linkText: "View Poll-Share Live",
    image: "/poll-share.png",
  },

  // Web3 & Blockchain
  {
    id: "erc4337-smart-wallet",
    title: "ERC-4337 Smart Wallet",
    category: "Web3 & Blockchain",
    tags: ["ERC-4337", "Solidity", "Ethers.js"],
    description:
      "Custom EntryPoint, modular validation, account abstraction (Sepolia).",
    kpis: [
      { value: "Sepolia", label: "Network" },
      { value: "Custom", label: "EntryPoint" },
    ],
    image: "/erc4337.png",
  },

  {
    id: "universal-wallet",
    title: "Universal Wallet",
    category: "Web3 & Blockchain",
    tags: ["Wallet", "React", "Solidity"],
    description:
      "ERC-20/721 compatible wallet; account abstraction; React dApp UI.",
    kpis: [
      { value: "AA", label: "Flow" },
      { value: "ERC-20/721", label: "Tokens" },
    ],
    image: "/universal-wallet.png",
  },

  // Experimental & Explorations
  {
    id: "project-snowman",
    title: "Project Snowman",
    category: "Experimental & Explorations",
    tags: ["IoT", "Python", "Env"],
    description:
      "IoT + predictive Python models + live telemetry and environmental impact logging.",
    kpis: [
      { value: "TRL-5→6", label: "Stage" },
      { value: "ESP32-S3", label: "Board" },
      { value: "x5", label: "DS18B20 Sensors" },
    ],
    image: "/project-snowman.png",
  },
];
