import {
  createOpportunity,
  updateOpportunity,
  addVerificationLog,
  getOpportunityById,
  getAllOpportunities as getAllOpportunitiesFromDB,
} from "../services/opportunityService.js";
import { getUserById } from "../services/userService.js";
import {
  analyzeOpportunityFraud,
  analyzeUserCredibility,
  generateFraudReport,
} from "../services/fraudDetectionService.js";

export const addOpportunity = async (req, res) => {
  try {
    // Normalize field names: accept both test-script and model field names
    const data = { ...req.body };
    if (data.category && !data.type) data.type = data.category;
    if (data.skills && !data.skillsRequired) data.skillsRequired = data.skills;
    delete data.category;
    delete data.skills;

    const opp = await createOpportunity(data);
    res.json(opp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateVerification = async (req, res) => {
  try {
    const { id } = req.params;
    let { status, score, verified } = req.body;

    // Accept `verified` boolean as an alternative to `status`
    if (status === undefined && verified !== undefined) {
      status = verified ? "verified" : "review";
    }
    if (score === undefined) {
      score = status === "verified" ? 100 : 50;
    }

    const updated = await updateOpportunity(id, {
      credibility: { score, status },
    });

    // Add verification log
    await addVerificationLog({
      opportunityId: id,
      adminId: req.user.id,
      status: status,
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Fraud Detection Endpoints

export const checkOpportunityFraud = async (req, res) => {
  try {
    const { id } = req.params;

    // If body is empty or missing fields, try to fetch from DB
    let opportunity;
    const hasBodyData = req.body.title || req.body.description || req.body.company;
    if (hasBodyData) {
      const { title, company, description, salary, requirements, location } = req.body;
      opportunity = { id, title, company, description, salary, requirements, location };
    } else {
      // Fetch from database
      const dbOpportunity = await getOpportunityById(id);
      if (!dbOpportunity) {
        return res.status(404).json({ error: "Opportunity not found" });
      }
      opportunity = dbOpportunity;
    }

    const result = await analyzeOpportunityFraud(opportunity);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const checkUserCredibility = async (req, res) => {
  try {
    const { id } = req.params;

    // If body is empty or missing fields, try to fetch from DB
    let user;
    const hasBodyData = req.body.name || req.body.email;
    if (hasBodyData) {
      const { name, email, role, createdAt } = req.body;
      user = { id, name, email, role, createdAt };
    } else {
      // Fetch from database
      const dbUser = await getUserById(id);
      if (!dbUser) {
        return res.status(404).json({ error: "User not found" });
      }
      user = dbUser;
    }

    const result = await analyzeUserCredibility(user);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const generateAdminFraudReport = async (req, res) => {
  try {
    let { opportunities } = req.body;

    // If no opportunities array provided, fetch all from DB
    if (!opportunities || !Array.isArray(opportunities)) {
      opportunities = await getAllOpportunitiesFromDB();
    }

    const result = await generateFraudReport(opportunities);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};