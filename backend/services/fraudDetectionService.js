import OpenAI from "openai";

let openaiClient = null;

const getOpenAIClient = () => {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set in environment variables");
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
};

/**
 * Analyze an opportunity listing for fraud indicators
 * @param {Object} opportunity - The opportunity object to analyze
 * @returns {Promise<Object>} Fraud analysis results
 */
export const analyzeOpportunityFraud = async (opportunity) => {
  try {
    const openai = getOpenAIClient();
    
    const prompt = `
You are a fraud detection expert for opportunity platforms (internships, scholarships, etc.).
Analyze the following opportunity listing for fraud indicators and return a JSON response.

Opportunity Details:
- Title: ${opportunity.title || "N/A"}
- Company: ${opportunity.company || "N/A"}
- Description: ${opportunity.description || "N/A"}
- Salary/Stipend: ${opportunity.salary || opportunity.stipend || "N/A"}
- Requirements: ${opportunity.requirements || "N/A"}
- Location: ${opportunity.location || "N/A"}

Analyze for these fraud indicators:
1. Unrealistic salary/stipend (too high for the role)
2. Vague or generic job description
3. Asks for upfront payment (visible in description)
4. Poor grammar or spelling (suspicious patterns)
5. Unclear company information
6. Red flag keywords (work from home instant payment, no experience needed for senior roles)

Return a JSON object with format:
{
  "fraudScore": 0-100 (0=safe, 100=definitely fraud),
  "riskLevel": "low" | "medium" | "high",
  "issues": ["issue1", "issue2"],
  "recommendation": "approve" | "review" | "reject",
  "explanation": "brief explanation"
}

Only respond with valid JSON, no other text.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 500,
    });

    const analysisText = response.choices[0].message.content;
    const analysis = JSON.parse(analysisText);

    return {
      success: true,
      analysis,
      opportunityId: opportunity.id,
      analyzedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Fraud detection error:", error);
    return {
      success: false,
      error: error.message,
      analysis: {
        fraudScore: 50,
        riskLevel: "medium",
        issues: ["Analysis failed - manual review recommended"],
        recommendation: "review",
        explanation: "Could not complete automated fraud detection",
      },
    };
  }
};

/**
 * Analyze a user profile for suspicious activity
 * @param {Object} user - The user object to analyze
 * @returns {Promise<Object>} User credibility analysis
 */
export const analyzeUserCredibility = async (user) => {
  try {
    const openai = getOpenAIClient();
    
    const prompt = `
You are a credibility analyzer for a career opportunity platform.
Assess the following user profile for suspicious patterns.

User Profile:
- Name: ${user.name || "N/A"}
- Email: ${user.email || "N/A"}
- Role: ${user.role || "N/A"}
- Created Date: ${user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}

Analyze for these credibility indicators:
1. Newly created account (high risk if < 1 day old)
2. Profile completeness (is key info missing?)
3. Email domain legitimacy (generic vs professional)
4. Suspicious patterns in behavior

Return a JSON object with format:
{
  "credibilityScore": 0-100 (0=not credible, 100=highly credible),
  "trustLevel": "low" | "medium" | "high",
  "concerns": ["concern1", "concern2"],
  "recommendation": "verified" | "unverified" | "flagged",
  "explanation": "brief explanation"
}

Only respond with valid JSON, no other text.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 500,
    });

    const analysisText = response.choices[0].message.content;
    const analysis = JSON.parse(analysisText);

    return {
      success: true,
      analysis,
      userId: user.id,
      analyzedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("User credibility analysis error:", error);
    return {
      success: false,
      error: error.message,
      analysis: {
        credibilityScore: 50,
        trustLevel: "medium",
        concerns: ["Analysis failed - manual review recommended"],
        recommendation: "unverified",
        explanation: "Could not complete automated credibility check",
      },
    };
  }
};

/**
 * Generate fraud detection summary for admin report
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<Object>} Summary of fraud risks
 */
export const generateFraudReport = async (opportunities) => {
  try {
    if (!opportunities || opportunities.length === 0) {
      return {
        success: true,
        summary: {
          totalAnalyzed: 0,
          highRiskCount: 0,
          mediumRiskCount: 0,
          lowRiskCount: 0,
          recommendation: "No opportunities to analyze",
        },
      };
    }

    let highRisk = 0;
    let mediumRisk = 0;

    // Analyze first 5 opportunities (to avoid API rate limiting)
    const sampleSize = Math.min(5, opportunities.length);
    for (let i = 0; i < sampleSize; i++) {
      const result = await analyzeOpportunityFraud(opportunities[i]);
      if (result.success) {
        if (result.analysis.riskLevel === "high") highRisk++;
        if (result.analysis.riskLevel === "medium") mediumRisk++;
      }
    }

    return {
      success: true,
      summary: {
        totalAnalyzed: sampleSize,
        totalOpportunities: opportunities.length,
        highRiskCount: highRisk,
        mediumRiskCount: mediumRisk,
        lowRiskCount: sampleSize - highRisk - mediumRisk,
        recommendation:
          highRisk > 0
            ? "Review flagged opportunities immediately"
            : "Platform appears clean",
      },
    };
  } catch (error) {
    console.error("Fraud report generation error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};
