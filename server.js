// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const favicon = require("serve-favicon");

const formRoutes = require("./routes/form");
const apps = require("./data/apps"); // <-- load apps once

dotenv.config();
const app = express();

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// CORS setup
app.use(
  cors({
    origin: [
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

// Static + favicon (only once)
app.use(express.static(path.join(__dirname, "public")));
app.use(favicon(path.join(__dirname, "public", "favicon.ico")));

// Routes
app.use("/api", formRoutes); // /api/submit etc.
// If you truly need /admin from formRoutes, mount ONLY that path:
app.use("/admin", formRoutes);

// Pages
app.get("/", (req, res) => {
  res.render("index", { apps }); // <-- THIS fixes "No apps found"
});

app.get("/submit", (req, res) => {
  res.render("submit");
});

app.get("/thank-you", (req, res) => {
  res.render("thank_you");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
