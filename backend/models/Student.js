import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  studentid: { type: String, required: true },
  phone: String,
  company: String,
  skill: String,
  location: String,
  password: { type: String, required: true }  // ✅ new field
});

const Student = mongoose.model("Student", studentSchema);
export default Student;
