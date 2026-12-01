// server.js
const path = require("path");

const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const session = require("express-session");
const favicon = require("serve-favicon");
const mongoose = require("mongoose");

dotenv.config();

const formRoutes = require("./routes/form");
const trackRoutes = require("./routes/track");

const apps = require("./data/apps");
const {
  buildPortfolioCatalog,
} = require("./data/portfolioCatalog");

const app = express();
const PORT = process.env.PORT || 5000;


// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const norm = (value) =>
  (value ?? "")
    .toString()
    .trim()
    .toLowerCase();

const slugify = (value) =>
  norm(value)
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function buildCategories(appList = []) {
  const labelByKey = new Map();

  for (const application of appList) {
    const rawCategory = (application.category ?? "")
      .toString()
      .trim();

    if (!rawCategory) {
      continue;
    }

    const categoryKey = norm(rawCategory);

    if (!labelByKey.has(categoryKey)) {
      labelByKey.set(categoryKey, rawCategory);
    }
  }

  const featuredCategoryKeys = new Set(
    appList
      .filter(
        (application) =>
          Boolean(application.featured) &&
          application.category
      )
      .map((application) =>
        norm(application.category)
      )
  );

  const featuredCategories = [...labelByKey.entries()]
    .filter(([categoryKey]) =>
      featuredCategoryKeys.has(categoryKey)
    )
    .sort((a, b) =>
      a[1].localeCompare(b[1])
    );

  const remainingCategories = [...labelByKey.entries()]
    .filter(
      ([categoryKey]) =>
        !featuredCategoryKeys.has(categoryKey)
    )
    .sort((a, b) =>
      a[1].localeCompare(b[1])
    );

  return [
    ...featuredCategories,
    ...remainingCategories,
  ].map(([, categoryName]) => ({
    name: categoryName,
    slug: slugify(categoryName),
  }));
}


// --------------------------------------------------
// BUILD HOMEPAGE DATA
// --------------------------------------------------

const portfolio = buildPortfolioCatalog(apps);
const categories = buildCategories(portfolio.apps);


// --------------------------------------------------
// VIEW ENGINE
// --------------------------------------------------

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Needed for secure cookies behind Render/proxy HTTPS.
app.set("trust proxy", 1);


// --------------------------------------------------
// CORS
// --------------------------------------------------

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:5000",
      "https://appintelligence.ca",
      "https://www.appintelligence.ca",
    ],
    credentials: true,
  })
);


// --------------------------------------------------
// MIDDLEWARE
// --------------------------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    name: "app_intelligence_admin",

    secret:
      process.env.SESSION_SECRET ||
      "change-this-session-secret",

    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 4,
    },
  })
);

// --------------------------------------------------
// SHARED VIEW DATA
// --------------------------------------------------

app.use((req, res, next) => {
  res.locals.apps = portfolio.apps;
  res.locals.categories = categories;
  next();
});

// --------------------------------------------------
// STATIC FILES
// --------------------------------------------------

app.use(
  express.static(
    path.join(__dirname, "public")
  )
);

app.use(
  favicon(
    path.join(
      __dirname,
      "public",
      "favicon.ico"
    )
  )
);


// --------------------------------------------------
// ADMIN AUTHENTICATION
// --------------------------------------------------

app.post("/admin-login", (req, res) => {
  const { password } = req.body;

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({
      success: false,
      error:
        "Admin password is not configured.",
    });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({
      success: false,
      error: "Invalid password.",
    });
  }

  req.session.isAdmin = true;

  return res.json({
    success: true,
  });
});

app.post("/admin-logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        error: "Unable to end admin session.",
      });
    }

    res.clearCookie("app_intelligence_admin");

    return res.json({
      success: true,
    });
  });
});

app.get("/admin", (req, res) => {
  if (!req.session.isAdmin) {
    return res.redirect("/");
  }

  return res.redirect("/api/admin");
});


// --------------------------------------------------
// API ROUTES
// --------------------------------------------------

app.use("/api", formRoutes);
app.use("/", trackRoutes);


// --------------------------------------------------
// PAGE ROUTES
// --------------------------------------------------

app.get("/", (req, res) => {
  res.render("index", {
    ...portfolio,
    categories,
  });
});

app.get("/about", (req, res) => {
  res.render("aboutpage", {
    pageTitle: "About | App Intelligence.ca",
    pageDescription:
      "Learn about App Intelligence.ca, its founder, and the approach behind its software products and engineering services.",
  });
});

app.get(
  "/application-architect",
  (req, res) => {
    res.render("applicationArchitect");   
  }
);

app.get(
  "/fast-app-launch-lab",
  (req, res) => {
    res.render("fastAppLaunchLab");
  }
);

app.get(
  "/intelligent-engineering",
  (req, res) => {
    res.render("intelligentEngineering", {
      apps: portfolio.apps,
      categories,
    });
  }
);

app.get(
  "/experience-intelligence",
  (req, res) => {
    res.render("experienceIntelligence");
  }
);

app.get("/submit", (req, res) => {
  res.render("submit");
});

app.get("/thank-you", (req, res) => {
  res.render("thank_you");
});

app.get("/engineering-journal", (req, res) => {
  res.render("engineeringJournal");
});

// -----------------------------
// policy routes
// ------------------------------

app.get("/policies/privacy", (req, res) => {
  res.render("policies/privacy", {
    pageTitle: "Privacy Policy | App Intelligence.ca",
    pageDescription:
      "Learn how App Intelligence.ca collects, uses, protects, and manages personal information.",
  });
});

app.get("/policies/terms", (req, res) => {
  res.render("policies/terms", {
    pageTitle: "Terms of Service | App Intelligence.ca",
    pageDescription:
      "Review the terms governing the use of App Intelligence.ca websites, services, software, and consulting engagements.",
  });
});

app.get("/policies/cookies", (req, res) => {
  res.render("policies/cookies", {
    pageTitle: "Cookie Policy | App Intelligenceca",
    pageDescription:
      "Learn how App Intelligence.ca uses essential and analytics technologies on its website.",
  });
});

app.get("/policies/accessibility", (req, res) => {
  res.render("policies/accessibility", {
    pageTitle: "Accessibility Statement | App Intelligence.ca",
    pageDescription:
      "Read the App Intelligence.ca commitment to accessible digital products and inclusive user experiences.",
  });
});

app.get("/policies/ai-transparency", (req, res) => {
  res.render("policies/ai-transparency", {
    pageTitle: "AI Transparency | App Intelligence.ca",
    pageDescription:
      "Learn how App Intelligence.ca uses artificial intelligence with human engineering oversight.",
  });
});

app.get("/policies/security", (req, res) => {
  res.render("policies/security", {
    pageTitle: "Security Policy | App Intelligence.ca",
    pageDescription:
      "Review the security principles used by App Intelligence.ca when designing and delivering software.",
  });
});

app.get("/policies/responsible-disclosure", (req, res) => {
  res.render("policies/responsible-disclosure", {
    pageTitle: "Responsible Disclosure | App Intelligence.ca",
    pageDescription:
      "Report a potential security vulnerability to App Intelligence.ca responsibly.",
  });
});

app.get("/policies/service-expectations", (req, res) => {
  res.render("policies/service-expectations", {
    pageTitle: "Service Expectations | App Intelligence.ca",
    pageDescription:
      "Understand the communication, delivery, testing, and collaboration standards used by App Intelligence.ca.",
  });
});

app.get("/trust-center", (req, res) => {
  res.render("trust-center", {
    pageTitle: "Trust Center | App Intelligence.ca",
    pageDescription:
      "Review App Intelligence.ca policies for privacy, security, artificial intelligence, accessibility, responsible disclosure, and professional service delivery.",
  });
});
// --------------------------------------------------
// DATABASE + SERVER STARTUP
// --------------------------------------------------

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "MongoDB connection error:",
      error
    );

    process.exitCode = 1;
  });