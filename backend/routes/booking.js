const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/bookings.json");

router.post("/", (req, res) => {
  console.log("🔁 Booking route hit");

  const { place, guests, arrival, leaving } = req.body;
  console.log("📦 Received body:", req.body);

  if (!place || !guests || !arrival || !leaving) {
    console.log("❌ Missing fields");
    return res.status(400).json({ error: "All fields are required." });
  }

  const newBooking = {
    id: Date.now(),
    place,
    guests,
    arrival,
    leaving,
  };

  try {
    console.log("📁 Reading JSON file:", filePath);
    const existing = JSON.parse(fs.readFileSync(filePath));
    console.log("✅ Current bookings count:", existing.length);

    existing.push(newBooking);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    console.log("💾 Booking saved!");

    res.status(201).json({ message: "Booking saved successfully", booking: newBooking });
  } catch (err) {
    console.error("🚨 Error writing to file:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
