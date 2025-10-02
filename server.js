// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const formRoutes = require("./routes/form");
const favicon = require("serve-favicon");

const app = express();
dotenv.config();

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// CORS setup
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5000",
    "https://appintelligence.ca",
    "https://www.appintelligence.ca"
  ],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Mount routes
app.use("/", formRoutes);        // Handles /admin and future frontend routes
app.use("/api", formRoutes);     // Handles /api/submit

// Static views
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/submit", (req, res) => {
  res.render("submit");
});
app.use(express.static(path.join(__dirname, "public")));  // keep this
app.use(favicon(path.join(__dirname, "public", "favicon.ico"))); // add this


app.get("/thank-you", (req, res) => {
  res.render("thank_you");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
