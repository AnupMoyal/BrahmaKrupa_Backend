const express = require("express");
const router = express.Router();
const Inquiry = require("../models/Inquiry");
const {
  sendEmailNotification,
  sendWhatsAppNotification,
} = require("../utils/notify");

// POST /api/inquiries -> create a new inquiry (from contact form)
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, material, quantity, location, message } =
      req.body;

    if (!name || !phone) {
      return res
        .status(400)
        .json({ success: false, error: "Name and phone are required." });
    }

    const inquiry = await Inquiry.create({
      name,
      phone,
      email,
      material,
      quantity,
      location,
      message,
    });

    // Respond immediately — inquiry is already saved. Notifications run in
    // the background so a slow/failed WhatsApp or email send never blocks
    // or breaks the form submission for the user.
    res.status(201).json({ success: true, data: inquiry });

    sendEmailNotification(inquiry).catch((err) =>
      console.error("[notify] email error:", err.message)
    );
    sendWhatsAppNotification(inquiry).catch((err) =>
      console.error("[notify] whatsapp error:", err.message)
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error." });
  }
});

// GET /api/inquiries -> list all inquiries (simple admin use, newest first)
router.get("/", async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error." });
  }
});

// PATCH /api/inquiries/:id -> update status (new/contacted/closed)
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!inquiry) {
      return res
        .status(404)
        .json({ success: false, error: "Inquiry not found." });
    }
    res.json({ success: true, data: inquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error." });
  }
});

// DELETE /api/inquiries/:id
router.delete("/:id", async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res
        .status(404)
        .json({ success: false, error: "Inquiry not found." });
    }
    res.json({ success: true, data: {} });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error." });
  }
});

module.exports = router;
