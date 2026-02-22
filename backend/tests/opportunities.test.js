import { jest } from "@jest/globals";

// Mock services
const mockGetAllOpportunities = jest.fn();
const mockGetOpportunityById = jest.fn();
const mockGetUserById = jest.fn();

jest.unstable_mockModule("../services/opportunityService.js", () => ({
    getAllOpportunities: mockGetAllOpportunities,
    getOpportunityById: mockGetOpportunityById,
}));

jest.unstable_mockModule("../services/userService.js", () => ({
    getUserById: mockGetUserById,
}));

// Mock matchEngine with a simple implementation
jest.unstable_mockModule("../utils/matchEngine.js", () => ({
    calculateMatchScore: jest.fn(() => 50),
}));

const { getAllOpportunities, getMatchedOpportunities } = await import(
    "../controllers/opportunityController.js"
);
const { calculateMatchScore } = await import("../utils/matchEngine.js");

describe("Opportunity Controller", () => {
    let req, res;

    beforeEach(() => {
        req = { user: { id: "test@example.com" } };
        res = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
        };
        jest.clearAllMocks();
    });

    describe("getAllOpportunities", () => {
        test("should return all opportunities", async () => {
            const opps = [
                { id: "1", title: "SWE Intern" },
                { id: "2", title: "Data Science" },
            ];
            mockGetAllOpportunities.mockResolvedValue(opps);

            await getAllOpportunities(req, res);

            expect(res.json).toHaveBeenCalledWith(opps);
        });

        test("should return empty array when no opportunities exist", async () => {
            mockGetAllOpportunities.mockResolvedValue([]);

            await getAllOpportunities(req, res);

            expect(res.json).toHaveBeenCalledWith([]);
        });

        test("should return 500 on error", async () => {
            mockGetAllOpportunities.mockRejectedValue(new Error("DB error"));

            await getAllOpportunities(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });
    });

    describe("getMatchedOpportunities", () => {
        test("should return matched opportunities sorted by score", async () => {
            const user = {
                id: "test@example.com",
                onboarding: { field: "tech", skills: ["JS"] },
            };
            const opps = [
                { id: "1", title: "SWE Intern" },
                { id: "2", title: "ML Intern" },
            ];

            mockGetUserById.mockResolvedValue(user);
            mockGetAllOpportunities.mockResolvedValue(opps);

            // Different scores for sorting test
            calculateMatchScore.mockReturnValueOnce(30).mockReturnValueOnce(80);

            await getMatchedOpportunities(req, res);

            expect(res.json).toHaveBeenCalled();
            const result = res.json.mock.calls[0][0];
            expect(result[0].matchScore).toBeGreaterThanOrEqual(result[1].matchScore);
        });

        test("should return 404 if user not found", async () => {
            mockGetUserById.mockResolvedValue(null);

            await getMatchedOpportunities(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("should return 500 on service error", async () => {
            mockGetUserById.mockRejectedValue(new Error("Service error"));

            await getMatchedOpportunities(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });
    });
});
