import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: String,
  location: String,
  email: String,
  phone: String,
  website: String,
  availablePositions: [String],
  requirements: [String],
  duration: String,
  stipend: String,
  deadline: String,
  contactPerson: {
    name: String,
    position: String,
    email: String,
    phone: String,
  },
  attachedStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  slotsAvailable: Number,
  dateAdded: { type: Date, default: Date.now },
});

const Company = mongoose.model("Company", companySchema);
export default Company;
