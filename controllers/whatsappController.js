// controllers/whatsappController.js
exports.handleEvent = (data) => {
  if (!data.entry) return;

  data.entry.forEach((entry) => {
    entry.changes.forEach((change) => {
      const msg = change.value?.messages?.[0];
      if (msg) {
        console.log("📲 User Message: ", msg.text?.body);
        // Auto-reply or process message
      }
    });
  });
};
