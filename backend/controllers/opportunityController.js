import {
  getAllOpportunities as getOpportunitiesFromDB,
  getOpportunityById,
} from "../services/opportunityService.js";
import { calculateMatchScore } from "../utils/matchEngine.js";
import { getUserById } from "../services/userService.js";

export const getAllOpportunities = async (req, res) => {
  try {
    const data = await getOpportunitiesFromDB();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMatchedOpportunities = async (req, res) => {
  try {
    const user = await getUserById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const opportunities = await getOpportunitiesFromDB();

    const results = opportunities.map((o) => {
      // Convert Firestore doc to plain object for spreading
      const oppData = typeof o.toObject === "function" ? o.toObject() : { ...o };
      return {
        ...oppData,
        matchScore: calculateMatchScore(user, o),
      };
    });

    res.json(results.sort((a, b) => b.matchScore - a.matchScore));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};