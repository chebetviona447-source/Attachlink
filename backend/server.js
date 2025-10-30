// ================================
// ATTACHLINK Backend - server.js
// ================================

import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; // Database connection
import studentRoutes from "./routes/studentRoutes.js"; // Student routes
import companyRoutes from "./routes/companyRoutes.js"; // Company routes

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Connect to MongoDB
connectDB();

// ======== Middleware ========
app.use(cors());
app.use(bodyParser.json());

// ======== API Routes ========

// Root route (test)
app.get("/", (req, res) => {
  res.send("Welcome to ATTACHLINK Backend 🚀");
});

// Student routes
app.use("/api/students", studentRoutes);

// Company routes
app.use("/api/companies", companyRoutes);

// ======== Server Startup ========
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ ATTACHLINK backend running at: http://localhost:${PORT}`);
});
