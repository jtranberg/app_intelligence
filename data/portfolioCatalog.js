// data/portfolioCatalog.js
// Portfolio presentation model.
//
// Application content, drawer placement, featured status, and ordering now live
// in data/apps.js. This file only defines the available drawers and builds the
// view model consumed by index.ejs.

const drawerDefinitions = [
  {
    key: "operational-intelligence",
    title: "Operational Intelligence",
    note: "Observable systems, application health, workflow state, diagnostics, service operations, and decision visibility.",
  },
  {
    key: "telemetry-iot",
    title: "Telemetry & IoT Systems",
    note: "Connected devices, environmental signals, live telemetry, sensing, command systems, and field intelligence.",
  },
  {
    key: "ai-tools",
    title: "AI Tools & Applied Intelligence",
    note: "AI testing, diagnosis, image generation, interviewing, prompt-driven products, and human-guided decision support.",
  },
  {
    key: "prediction-sports",
    title: "Prediction & Sports Platforms",
    note: "Sports analytics, scouting, prediction systems, probabilities, comparisons, and fan-facing platforms.",
  },
  {
    key: "native-mobile",
    title: "Native & Mobile Applications",
    note: "React Native, Expo, mobile-first products, field tools, logistics apps, and app-store releases.",
  },
  {
    key: "community-travel",
    title: "Community, Safety & Travel",
    note: "Community mapping, public-interest tools, safer travel, checklists, and location-aware experiences.",
  },
  {
    key: "business-platforms",
    title: "Business & SaaS Platforms",
    note: "Vertical SaaS, customer portals, property systems, service platforms, lead handling, and business communication tools.",
  },
  {
    key: "tools-utilities",
    title: "Tools & Utilities",
    note: "Focused software for design, documents, comparison, polling, capture, planning, and everyday workflow support.",
  },
  {
    key: "creator-media",
    title: "Creator & Media Tools",
    note: "YouTube connections, environmental sound creation, publishing, music, performance, visual media, and creator workflows.",
  },
  {
    key: "fast-apps",
    title: "Fast App Launch Lab",
    note: "Focused client apps, fundraising pages, rapid MVPs, one-day builds, and validation-ready launches.",
  },
  {
    key: "framework-comparisons",
    title: "Framework Comparisons",
    note: "Equivalent products implemented across React, Angular, and Vue to compare architecture, state, routing, and developer experience.",
  },
  {
    key: "web3-blockchain",
    title: "Web3 & Blockchain",
    note: "Smart contracts, account abstraction, wallets, voting, governance, token utility, and decentralized application research.",
  },
  {
    key: "game-room",
    title: "The Game Room",
    note: "Actual games, arcade builds, physics experiments, playable systems, and interactive entertainment.",
  },
  {
    key: "tranberg",
    title: "The Tranberg Drawer",
    note: "Tranberg-branded companies, personal platforms, historical portfolio sites, and the wider product ecosystem.",
  },
];

const legacyAssignments = {
  "sonic-syndicator": "operational-intelligence",
  technician: "operational-intelligence",

  "project-falcon": "telemetry-iot",
  "project-snowman": "telemetry-iot",
  "be-brave-to-breathe": "telemetry-iot",

  "dr-epidermis": "ai-tools",
  "historically-accurate": "ai-tools",
  "the-interviewer": "ai-tools",
  vidocq: "ai-tools",

  proprobets: "prediction-sports",

  "in-and-out-app": "native-mobile",
  "contractor's-little-black-book": "native-mobile",
  "soundscapes-chill": "native-mobile",

  "safe-spaces": "community-travel",
  "travel-checklist-plus": "community-travel",

  "contact-hub": "business-platforms",
  "tenant-portal": "business-platforms",
  "the-real-mystery": "business-platforms",

  "color-mixer-pro": "tools-utilities",
  "bank-pdf-magic": "tools-utilities",
  "agent-screenshot": "tools-utilities",
  "poll-share": "tools-utilities",

  "covercraft": "creator-media",
  "tour-de-force": "creator-media",
  "the-11-minute-ticket": "creator-media",

  "capitals-fundraising": "fast-apps",
  "comework4me": "fast-apps",

  "ticket-creator-angular": "framework-comparisons",
  "ticket-creator-react": "framework-comparisons",
  "ticket-creator-vue": "framework-comparisons",

  "blockchain-voting-dapp": "web3-blockchain",
  "frontend-contract": "web3-blockchain",
  "erc4337-smart-wallet": "web3-blockchain",
  "universal-wallet": "web3-blockchain",

  "rift-arena": "game-room",
  "dodge-bomb": "game-room",
  blaasteroids: "game-room",

  "jay-tranberg-portfolio": "tranberg",
  "jaytranberg-com": "tranberg",
  "tranberg-innovations": "tranberg",
};

const normalizeOrder = (value, fallback = Number.MAX_SAFE_INTEGER) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const sortByFeaturedOrder = (a, b) => {
  const orderDifference =
    normalizeOrder(a.featuredOrder) - normalizeOrder(b.featuredOrder);

  if (orderDifference !== 0) {
    return orderDifference;
  }

  return (a.title || "").localeCompare(b.title || "");
};

const sortByTitle = (a, b) => (a.title || "").localeCompare(b.title || "");

function buildPortfolioCatalog(apps = []) {
  const normalizedApps = Array.isArray(apps)
    ? apps.map((app) => ({
        ...app,

        tags: Array.isArray(app.tags) ? [...app.tags] : [],

        kpis: Array.isArray(app.kpis)
          ? app.kpis.map((kpi) => ({ ...kpi }))
          : [],
      }))
    : [];

  const validDrawerKeys = new Set(
    drawerDefinitions.map((drawer) => drawer.key),
  );

  // Resolve one drawer for every app.
  // New app.division metadata wins.
  // legacyAssignments keeps older apps working.
  const resolvedApps = normalizedApps.map((app) => {
    const requestedDivision = app.division || legacyAssignments[app.id];

    const resolvedDivision = validDrawerKeys.has(requestedDivision)
      ? requestedDivision
      : null;

    return {
      ...app,
      resolvedDivision,
    };
  });

  const featuredSystems = resolvedApps
    .filter((app) => app.featured === true)
    .sort(sortByFeaturedOrder)
    .map((app) => ({
      label: app.featuredLabel || app.category || "Featured System",

      app,

      fallbackTitle: app.title,

      fallbackDescription: app.description || "",

      fallbackLink: app.linkUrl || "#apps",
    }));

  const archiveDrawers = drawerDefinitions
    .map((drawer) => ({
      ...drawer,

      apps: resolvedApps
        .filter((app) => app.resolvedDivision === drawer.key)
        .sort(sortByTitle),
    }))
    .filter((drawer) => drawer.apps.length > 0);

  const uncategorizedArchive = resolvedApps
    .filter((app) => !app.resolvedDivision)
    .sort(sortByTitle);

  return {
    apps: resolvedApps,
    featuredSystems,
    archiveDrawers,
    uncategorizedArchive,
  };
}

module.exports = {
  buildPortfolioCatalog,
  drawerDefinitions,
};
