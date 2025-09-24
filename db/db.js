const mongoose = require("mongoose");

function connectDB() {
  // console.log("Connecting to:", process.env.MONGO_URL);

  mongoose.connect(process.env.MONGO_URL)
    .then(() => {
      console.log("✅ MongoDB connected");
    })
    .catch((err) => {
      console.error("❌ DB Connection Error:", err.message);
      process.exit(1);
    });
}

module.exports = connectDB;
