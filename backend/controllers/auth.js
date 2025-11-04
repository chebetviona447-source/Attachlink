import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Student from "../models/student.js";
import Company from "../models/company.js";

const JWT_SECRET = "attachlink_secret"; // use .env in real app

// ==========================
// STUDENT REGISTER
// ==========================
export const studentRegister = async (req, res) => {
  try {
    const { fullname, email, password, studentid } = req.body;

    if (!fullname || !email || !password || !studentid) {
      return res.status(400).json({ error: "All fields required" });
    }

    const existing = await Student.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);

    const student = new Student({
      fullname,
      email,
      password: hashed,
      studentid
    });

    await student.save();
    res.json({ message: "Student registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// STUDENT LOGIN
// ==========================
export const studentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email });

    if (!student) return res.status(404).json({ error: "Student not found" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: student._id }, JWT_SECRET, { expiresIn: "1h" });

    res.json({ message: "Login successful", token, student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// COMPANY REGISTER
// ==========================
export const companyRegister = async (req, res) => {
  try {
    const { name, email, password, location, field } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields required" });
    }

    const existing = await Company.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const company = new Company({ name, email, password: hashed, location, field });
    await company.save();

    res.json({ message: "Company registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// COMPANY LOGIN
// ==========================
export const companyLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const company = await Company.findOne({ email });

    if (!company) return res.status(404).json({ error: "Company not found" });

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: company._id }, JWT_SECRET, { expiresIn: "1h" });

    res.json({ message: "Login successful", token, company });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 