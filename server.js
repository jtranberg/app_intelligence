// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const favicon = require("serve-favicon");
const session = require("express-session");

dotenv.config();

const formRoutes = require("./routes/form");
const trackRoutes = require("./routes/track");
const apps = require("./data/apps");

const app = express();

const norm = (s) => (s ?? "").toString().trim().toLowerCase();

const slugify = (s) =>
  (s ?? "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function buildCategories(apps) {
  const labelByKey = new Map();

  for (const a of apps) {
    const raw = (a.category ?? "").toString().trim();
    if (!raw) continue;

    const key = norm(raw);
    if (!labelByKey.has(key)) labelByKey.set(key, raw);
  }

  const featuredKeys = new Set(
    apps.filter((a) => !!a.featured && a.category).map((a) => norm(a.category))
  );

  const featured = [...labelByKey.entries()]
    .filter(([key]) => featuredKeys.has(key))
    .sort((a, b) => a[1].localeCompare(b[1]));

  const rest = [...labelByKey.entries()]
    .filter(([key]) => !featuredKeys.has(key))
    .sort((a, b) => a[1].localeCompare(b[1]));

  return [...featured, ...rest].map(([_, name]) => ({
    name,
    slug: slugify(name),
  }));
}

const categories = buildCategories(apps);

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Needed for secure cookies on Render/proxy HTTPS
app.set("trust proxy", 1);

// CORS setup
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

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(
  session({
    name: "app_intelligence_admin",
    secret: process.env.SESSION_SECRET || "change-this-session-secret",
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

// Static + favicon
app.use(express.static(path.join(__dirname, "public")));
app.use(favicon(path.join(__dirname, "public", "favicon.ico")));

// Admin login
app.post("/admin-login", (req, res) => {
  const { password } = req.body;

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({
      success: false,
      error: "Admin password is not configured.",
    });
  }

  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;

    return res.json({
      success: true,
    });
  }

  return res.status(401).json({
    success: false,
    error: "Invalid password.",
  });
});

app.get("/application-architect", (req, res) => {
  res.render("applicationArchitect");
});

// Admin logout
app.post("/admin-logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("app_intelligence_admin");

    return res.json({
      success: true,
    });
  });
});

// Protect /admin, then forward to your existing admin route
app.get("/admin", (req, res) => {
  if (!req.session.isAdmin) {
    return res.redirect("/");
  }

  return res.redirect("/api/admin");
});

// Routes
app.use("/api", formRoutes);
app.use("/", trackRoutes);

// Pages
app.get("/", (req, res) => {
  res.render("index", {
    apps,
    categories,
  });
});

app.get("/fast-app-launch-lab", (req, res) => {
  res.render("fastAppLaunchLab");
});

app.get("/intelligent-engineering", (req, res) => {
  res.render("intelligentEngineering", {
    apps,
    categories,
  });
});

app.get("/submit", (req, res) => {
  res.render("submit");
});

app.get("/thank-you", (req, res) => {
  res.render("thank_you");
});

app.get("/experience-intelligence", (req, res) => {
  res.render("experienceIntelligence");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });