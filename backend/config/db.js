// ================================
// ATTACHLINK Backend - Database Connection (db.js)
// ================================

import mongoose from "mongoose";

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect using MONGO_URI from .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Successfully connected to MongoDB Atlas!");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Stop the server if DB connection fails
  }
};

export default connectDB;
