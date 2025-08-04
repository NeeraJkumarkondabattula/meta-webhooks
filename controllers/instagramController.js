// controllers/instagramController.js
exports.handleEvent = (data) => {
  if (!data.entry) return;

  data.entry.forEach((entry) => {
    entry.changes.forEach((change) => {
      if (change.field === "comments") {
        console.log("🗨️ New Comment: ", change.value);
        // Save to DB or trigger AI reply
      }

      if (change.field === "messages") {
        console.log("📩 New DM: ", change.value);
        // Auto-respond or process
      }
    });
  });
};
