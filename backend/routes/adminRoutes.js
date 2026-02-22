import express from "express";
import { adminOnly } from "../middleware/roleMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  addOpportunity,
  updateVerification,
  checkOpportunityFraud,
  checkUserCredibility,
  generateAdminFraudReport,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/add", protect, adminOnly, addOpportunity);
router.put("/verify/:id", protect, adminOnly, updateVerification);

// Fraud Detection Routes
router.post("/fraud/check-opportunity/:id", protect, adminOnly, checkOpportunityFraud);
router.post("/fraud/check-user/:id", protect, adminOnly, checkUserCredibility);
router.post("/fraud/report", protect, adminOnly, generateAdminFraudReport);

export default router;