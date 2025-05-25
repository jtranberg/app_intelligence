// routes/form.js
const express = require("express");
const router = express.Router();
const Submission = require("../models/Submission");
const nodemailer = require("nodemailer");

router.post("/submit", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    // Save to MongoDB
    const entry = new Submission({ name, email, subject, message });
    await entry.save();

    // Send email to site owner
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
      subject: `New submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}`,
    });

    // Send auto-reply to the user
    await transporter.sendMail({
      from: `"App Intelligence" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thanks for submitting your idea!`,
      text: `Hi ${name},\n\nThanks for reaching out to App Intelligence. We've received your idea titled "${subject}". We'll review it and get back to you soon if we need more info.\n\n— The App Intelligence Team`,
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Submission error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Admin page route
router.get("/admin", async (req, res) => {
  try {
    const entries = await Submission.find().sort({ submittedAt: -1 });
    res.render("admin", { entries });
  } catch (err) {
    console.error("Error loading admin page:", err);
    res.status(500).send("Error loading admin page.");
  }
});

module.exports = router;
