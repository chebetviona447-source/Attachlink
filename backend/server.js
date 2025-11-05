import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; // Database connection
import studentRoutes from "./routes/studentRoutes.js"; // Student routes
import companyRoutes from "./routes/companyRoutes.js"; // Company routes

dotenv.config();

const app = express();
connectDB();

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Welcome to ATTACHLINK Backend 🚀");
});

app.use("/api/students", studentRoutes);
app.use("/api/companies", companyRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ ATTACHLINK backend running at: http://localhost:${PORT}`);
});
