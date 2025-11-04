import Student from "../models/Student.js";
// import {Student}  from "../models/Student";
// const Student = require("../models/Student");
// ✅ Register a new student
export const registerStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Student registered successfully!" });
  } catch (error) {
    console.error("❌ Error registering student:", error);
    res.status(500).json({ error: "Failed to register student" });
  }
};

// ✅ Get all students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    console.error("❌ Error fetching students:", error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

  
    