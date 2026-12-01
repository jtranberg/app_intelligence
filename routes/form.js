const express = require("express");
const { rateLimit } = require("express-rate-limit");
const Submission = require("../models/Submission");
const nodemailer = require("nodemailer");

const router = express.Router();

const submissionLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many submissions. Please try again in 30 minutes.",
  },
});

router.post("/submit", submissionLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const looksLikeBotSpam = [name, subject, message].every(
      (value) =>
        typeof value === "string" && /^[A-Za-z]{16,}$/.test(value.trim())
    );

    if (looksLikeBotSpam) {
      return res.status(400).json({
        success: false,
        error: "Please use a descriptive subject and message, then try again.",
      });
    }

    const entry = new Submission({ name, email, subject, message });
    await entry.save();

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New App Intelligence.ca submission",
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}`,
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Submission error:", err);
    res.status(500).json({
      success: false,
      error: "Unable to process submission.",
    });
  }
});

router.get("/admin", (_req, res) => {
  res.sendStatus(404);
});

module.exports = router;