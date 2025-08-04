// webhooks/instagram.js
const express = require("express");
const router = express.Router();

// Verification for GET
router.get("/", (req, res) => {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Handle webhook POST
router.post("/", (req, res) => {
  const data = req.body;
  console.log("📥 Instagram Event: ", JSON.stringify(data, null, 2));
  // Send to controller
  require("../controllers/instagramController").handleEvent(data);
  res.sendStatus(200);
});

module.exports = router;
