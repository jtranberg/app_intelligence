// routes/track.js
const express = require("express");
const router = express.Router();
const Counter = require("../models/Counter");

// POST /track  → record events
router.post("/track", async (req, res) => {
  try {
    const { event, props } = req.body || {};
    const appId = props?.appId ? String(props.appId).slice(0, 80) : "";

    if (event === "home_view") {
      await Counter.updateOne(
        { _id: "homeViews" },
        { $inc: { value: 1 } },
        { upsert: true }
      );
    }

    if (event === "app_outclick" && appId) {
      await Counter.updateOne(
        { _id: `app:${appId}:outclicks` },
        { $inc: { value: 1 } },
        { upsert: true }
      );
    }

    res.json({ ok: true });
  } catch (err) {
    console.error("track error:", err);
    res.status(500).json({ ok: false });
  }
});

// GET /stats  → homepage views
router.get("/stats", async (req, res) => {
  try {
    const doc = await Counter.findById("homeViews").lean();
    res.json({ homeViews: doc?.value || 0 });
  } catch (err) {
    res.json({ homeViews: 0 });
  }
});

// GET /app-stats?appId=xyz  → per-app clicks
router.get("/app-stats", async (req, res) => {
  try {
    const appId = req.query.appId ? String(req.query.appId).slice(0, 80) : "";
    if (!appId) return res.json({ clicks: 0 });

    const doc = await Counter.findById(`app:${appId}:outclicks`).lean();
    res.json({ appId, clicks: doc?.value || 0 });
  } catch (err) {
    res.json({ clicks: 0 });
  }
});

module.exports = router;
