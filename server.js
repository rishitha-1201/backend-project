// server.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("./app"); // Import the Express app

dotenv.config();

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("Error: Missing required environment variables");
  process.exit(1);
}

// Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    if (process.env.NODE_ENV !== "test") {
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    }
  })
  .catch((err) => {
    console.error(`Database connection error: ${err.message}`);
  });

module.exports = app; // Export the app for testing
