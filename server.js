const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// MongoDB connection
let isConnected = false;

async function connectDB() {
  if (isConnected) return; // prevent reconnects
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("✅ Connected to MongoDB successfully!");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
  }
}

connectDB(); // connect once on startup

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/reviews", require("./routes/reviews"));

// Export app for Vercel
module.exports = app;
