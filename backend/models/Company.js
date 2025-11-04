import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: String,
  location: String,
  email: { type: String, required: true, unique: true },  // ✅ required for login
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

  // ✅ new field for authentication
  password: { type: String, required: true },
});

const Company = mongoose.model("Company", companySchema);
export default Company;
