import express from "express";
import { addCompany, getAllCompanies, getCompanyById } from "../controllers/companyController.js";

const router = express.Router();

// POST - Add new company
router.post("/", addCompany);

// GET - All companies
router.get("/", getAllCompanies);

// GET - Single company by ID
router.get("/:id", getCompanyById);

export default router;
