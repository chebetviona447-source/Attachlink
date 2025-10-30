import express from "express";
import { registerStudent, getAllStudents } from "../controllers/studentController.js";

const router = express.Router();

// Route to register a new student
router.post("/register", registerStudent);

// Route to get all students
router.get("/", getAllStudents);

export default router;
