import Company from "../models/Company.js";

// Register a new company
export const addCompany = async (req, res) => {
  try {
    const company = new Company(req.body);
    await company.save();
    res.status(201).json({ message: "✅ Company added successfully!", company });
  } catch (error) {
    console.error("❌ Error adding company:", error);
    res.status(500).json({ error: "Failed to add company." });
  }
};

// Get all companies
export const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find();
    res.status(200).json(companies);
  } catch (error) {
    console.error("❌ Error fetching companies:", error);
    res.status(500).json({ error: "Failed to fetch companies." });
  }
};

// Get one company by ID
export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ error: "Company not found." });
    }
    res.json(company);
  } catch (error) {
    console.error("❌ Error fetching company:", error);
    res.status(500).json({ error: "Failed to fetch company." });
  }
};
