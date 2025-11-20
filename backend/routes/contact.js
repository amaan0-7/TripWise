const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const contactsFile = path.join(__dirname, "../data/contacts.json");

// POST /api/contact
router.post("/", (req, res) => {
    console.log("Contact endpoint hit with data:", req.body);

  const { name, email, number, subject, message } = req.body;

  if (!name || !email || !number || !subject || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const newContact = {
    id: Date.now(),
    name,
    email,
    number,
    subject,
    message,
  };

  const contacts = JSON.parse(fs.readFileSync(contactsFile));
  contacts.push(newContact);
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

  res.status(201).json({ message: "Message received successfully", contact: newContact });
});

module.exports = router;
