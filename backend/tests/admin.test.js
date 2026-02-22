import { jest } from "@jest/globals";

// Mock services
const mockCreateOpportunity = jest.fn();
const mockUpdateOpportunity = jest.fn();
const mockAddVerificationLog = jest.fn();
const mockGetOpportunityById = jest.fn();
const mockGetAllOpportunities = jest.fn();
const mockAnalyzeOpportunityFraud = jest.fn();
const mockAnalyzeUserCredibility = jest.fn();
const mockGenerateFraudReport = jest.fn();
const mockGetUserById = jest.fn();

jest.unstable_mockModule("../services/opportunityService.js", () => ({
    createOpportunity: mockCreateOpportunity,
    updateOpportunity: mockUpdateOpportunity,
    addVerificationLog: mockAddVerificationLog,
    getOpportunityById: mockGetOpportunityById,
    getAllOpportunities: mockGetAllOpportunities,
}));

jest.unstable_mockModule("../services/fraudDetectionService.js", () => ({
    analyzeOpportunityFraud: mockAnalyzeOpportunityFraud,
    analyzeUserCredibility: mockAnalyzeUserCredibility,
    generateFraudReport: mockGenerateFraudReport,
}));

jest.unstable_mockModule("../services/userService.js", () => ({
    getUserById: mockGetUserById,
}));

const {
    addOpportunity,
    updateVerification,
    checkOpportunityFraud,
    checkUserCredibility,
    generateAdminFraudReport,
} = await import("../controllers/adminController.js");

describe("Admin Controller", () => {
    let req, res;

    beforeEach(() => {
        req = { body: {}, params: {}, user: { id: "admin@example.com", role: "admin" } };
        res = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
        };
        jest.clearAllMocks();
    });

    describe("addOpportunity", () => {
        test("should add an opportunity with standard fields", async () => {
            req.body = {
                title: "Software Engineer",
                type: "internship",
                skillsRequired: ["JavaScript"],
                location: "Remote",
            };

            const created = { id: "opp1", ...req.body, createdAt: new Date() };
            mockCreateOpportunity.mockResolvedValue(created);

            await addOpportunity(req, res);

            expect(res.json).toHaveBeenCalledWith(created);
        });

        test("should normalize category to type and skills to skillsRequired", async () => {
            req.body = {
                title: "Software Engineer",
                category: "tech",
                skills: ["JavaScript", "React"],
                location: "Remote",
            };

            mockCreateOpportunity.mockResolvedValue({ id: "opp2" });

            await addOpportunity(req, res);

            expect(mockCreateOpportunity).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: "tech",
                    skillsRequired: ["JavaScript", "React"],
                })
            );
            // Ensure category and skills are removed
            const calledWith = mockCreateOpportunity.mock.calls[0][0];
            expect(calledWith.category).toBeUndefined();
            expect(calledWith.skills).toBeUndefined();
        });

        test("should return 500 on error", async () => {
            req.body = { title: "Test" };
            mockCreateOpportunity.mockRejectedValue(new Error("DB error"));

            await addOpportunity(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });
    });

    describe("updateVerification", () => {
        test("should update with status and score", async () => {
            req.params = { id: "opp1" };
            req.body = { status: "verified", score: 95 };

            mockUpdateOpportunity.mockResolvedValue({ id: "opp1", credibility: { status: "verified", score: 95 } });
            mockAddVerificationLog.mockResolvedValue({ id: "log1" });

            await updateVerification(req, res);

            expect(mockUpdateOpportunity).toHaveBeenCalledWith("opp1", {
                credibility: { score: 95, status: "verified" },
            });
            expect(mockAddVerificationLog).toHaveBeenCalled();
            expect(res.json).toHaveBeenCalled();
        });

        test("should accept verified boolean and convert to status", async () => {
            req.params = { id: "opp1" };
            req.body = { verified: true };

            mockUpdateOpportunity.mockResolvedValue({ id: "opp1" });
            mockAddVerificationLog.mockResolvedValue({ id: "log1" });

            await updateVerification(req, res);

            expect(mockUpdateOpportunity).toHaveBeenCalledWith("opp1", {
                credibility: { score: 100, status: "verified" },
            });
        });

        test("should default unverified to review status", async () => {
            req.params = { id: "opp1" };
            req.body = { verified: false };

            mockUpdateOpportunity.mockResolvedValue({ id: "opp1" });
            mockAddVerificationLog.mockResolvedValue({ id: "log1" });

            await updateVerification(req, res);

            expect(mockUpdateOpportunity).toHaveBeenCalledWith("opp1", {
                credibility: { score: 50, status: "review" },
            });
        });
    });

    describe("checkOpportunityFraud", () => {
        test("should use body data when provided", async () => {
            req.params = { id: "opp1" };
            req.body = { title: "Test Opp", company: "TechCorp", description: "A role" };

            mockAnalyzeOpportunityFraud.mockResolvedValue({
                success: true,
                analysis: { fraudScore: 10, riskLevel: "low" },
            });

            await checkOpportunityFraud(req, res);

            expect(mockAnalyzeOpportunityFraud).toHaveBeenCalledWith(
                expect.objectContaining({ id: "opp1", title: "Test Opp" })
            );
            expect(res.json).toHaveBeenCalled();
        });

        test("should fetch from DB when body is empty", async () => {
            req.params = { id: "opp1" };
            req.body = {};

            mockGetOpportunityById.mockResolvedValue({
                id: "opp1",
                title: "DB Opportunity",
                description: "From database",
            });
            mockAnalyzeOpportunityFraud.mockResolvedValue({
                success: true,
                analysis: { fraudScore: 20, riskLevel: "low" },
            });

            await checkOpportunityFraud(req, res);

            expect(mockGetOpportunityById).toHaveBeenCalledWith("opp1");
            expect(res.json).toHaveBeenCalled();
        });

        test("should return 404 if opportunity not found in DB", async () => {
            req.params = { id: "nonexistent" };
            req.body = {};

            mockGetOpportunityById.mockResolvedValue(null);

            await checkOpportunityFraud(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("checkUserCredibility", () => {
        test("should fetch from DB when body is empty", async () => {
            req.params = { id: "user@example.com" };
            req.body = {};

            mockGetUserById.mockResolvedValue({
                id: "user@example.com",
                name: "Test User",
                email: "user@example.com",
                role: "student",
            });
            mockAnalyzeUserCredibility.mockResolvedValue({
                success: true,
                analysis: { credibilityScore: 80 },
            });

            await checkUserCredibility(req, res);

            expect(mockGetUserById).toHaveBeenCalledWith("user@example.com");
            expect(res.json).toHaveBeenCalled();
        });

        test("should return 404 if user not found", async () => {
            req.params = { id: "nobody" };
            req.body = {};

            mockGetUserById.mockResolvedValue(null);

            await checkUserCredibility(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("generateAdminFraudReport", () => {
        test("should use provided opportunities array", async () => {
            req.body = { opportunities: [{ title: "Opp1" }, { title: "Opp2" }] };

            mockGenerateFraudReport.mockResolvedValue({
                success: true,
                summary: { totalAnalyzed: 2 },
            });

            await generateAdminFraudReport(req, res);

            expect(mockGenerateFraudReport).toHaveBeenCalledWith([
                { title: "Opp1" },
                { title: "Opp2" },
            ]);
        });

        test("should fetch all opportunities when body has no array", async () => {
            req.body = {};

            mockGetAllOpportunities.mockResolvedValue([{ id: "opp1", title: "Test" }]);
            mockGenerateFraudReport.mockResolvedValue({
                success: true,
                summary: { totalAnalyzed: 1 },
            });

            await generateAdminFraudReport(req, res);

            expect(mockGetAllOpportunities).toHaveBeenCalled();
            expect(mockGenerateFraudReport).toHaveBeenCalledWith([{ id: "opp1", title: "Test" }]);
        });
    });
});
