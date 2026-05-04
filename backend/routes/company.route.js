import express from 'express';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import {
  getCompany,
  getCompanyById,
  registerCompany,
  updateCompany
} from '../controllers/company.controller.js';
import { singleUpload } from '../middlewares/multer.js';
import { Company } from '../models/company.model.js'; //  add this

const router = express.Router();

router.route("/register").post(isAuthenticated, registerCompany);
router.route("/get").get(isAuthenticated, getCompany);
router.route("/get/:id").get(isAuthenticated, getCompanyById);
router.route("/update/:id").put(isAuthenticated, singleUpload, updateCompany);

//  Add this new public route
router.get("/get", async (req, res) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 });
    res.status(200).json(companies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch companies", error: error.message });
  }
});

export default router;
