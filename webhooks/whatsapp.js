// webhooks/whatsapp.js
const express = require("express");
const router = express.Router();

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

router.post("/", (req, res) => {
  const data = req.body;
  console.log("📥 WhatsApp Message: ", JSON.stringify(data, null, 2));
  require("../controllers/whatsappController").handleEvent(data);
  res.sendStatus(200);
});

module.exports = router;
