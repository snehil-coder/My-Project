import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getAllOpportunities,
  getMatchedOpportunities
} from "../controllers/opportunityController.js";

const router = express.Router();

router.get("/", getAllOpportunities);
router.get("/matched", protect, getMatchedOpportunities);

export default router;