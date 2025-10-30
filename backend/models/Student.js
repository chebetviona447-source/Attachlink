import mongoose from "mongoose";

// Define the Student schema
const studentSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  studentid: { type: String, required: true },
  phone: { type: String },
  company: { type: String },
  skill: { type: String },
  location: { type: String },
}, {
  timestamps: true // adds createdAt and updatedAt fields automatically
});

// Create and export the model
const Student = mongoose.model("Student", studentSchema);

export default Student;
