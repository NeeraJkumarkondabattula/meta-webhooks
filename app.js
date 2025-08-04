const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

// Webhooks
app.use("/webhook/instagram", require("./webhooks/instagram"));
app.use("/webhook/whatsapp", require("./webhooks/whatsapp"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Webhook server running on port ${PORT}`);
});
