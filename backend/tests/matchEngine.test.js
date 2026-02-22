import { jest } from "@jest/globals";
import { calculateMatchScore } from "../utils/matchEngine.js";

describe("Match Engine - calculateMatchScore", () => {
    // Full user with complete onboarding
    const fullUser = {
        onboarding: {
            field: "tech",
            skills: ["JavaScript", "React", "Node.js"],
            year: "3rd",
            locationPrefs: { region: "Remote" },
        },
    };

    // Full opportunity
    const fullOpp = {
        field: "tech",
        skillsRequired: ["JavaScript", "React", "Python"],
        eligibilityYear: "3rd",
        location: "Remote",
        deadline: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(), // 30 days from now
    };

    test("should return a score > 0 for a matching user and opportunity", () => {
        const score = calculateMatchScore(fullUser, fullOpp);
        expect(score).toBeGreaterThan(0);
    });

    test("should return maximum score for perfect match", () => {
        const perfectOpp = {
            field: "tech",
            skillsRequired: ["JavaScript", "React", "Node.js"],
            eligibilityYear: "3rd",
            location: "Remote",
            deadline: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
        };
        const score = calculateMatchScore(fullUser, perfectOpp);
        expect(score).toBe(100);
    });

    test("should return 0 for completely non-matching user", () => {
        const mismatchUser = {
            onboarding: {
                field: "art",
                skills: ["Drawing", "Painting"],
                year: "1st",
                locationPrefs: { region: "Delhi" },
            },
        };
        const oppNoDeadline = { ...fullOpp, deadline: null };
        const score = calculateMatchScore(mismatchUser, oppNoDeadline);
        expect(score).toBe(0);
    });

    // Null safety tests
    test("should handle null user.onboarding gracefully", () => {
        const score = calculateMatchScore({ onboarding: null }, fullOpp);
        expect(score).toBeGreaterThanOrEqual(0);
    });

    test("should handle undefined user.onboarding gracefully", () => {
        const score = calculateMatchScore({}, fullOpp);
        expect(score).toBeGreaterThanOrEqual(0);
    });

    test("should handle empty skillsRequired (no division by zero)", () => {
        const oppNoSkills = { ...fullOpp, skillsRequired: [] };
        const score = calculateMatchScore(fullUser, oppNoSkills);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(Number.isFinite(score)).toBe(true);
    });

    test("should handle null skillsRequired", () => {
        const oppNullSkills = { ...fullOpp, skillsRequired: null };
        const score = calculateMatchScore(fullUser, oppNullSkills);
        expect(score).toBeGreaterThanOrEqual(0);
    });

    test("should handle missing deadline", () => {
        const oppNoDeadline = { ...fullOpp, deadline: null };
        const score = calculateMatchScore(fullUser, oppNoDeadline);
        expect(score).toBeGreaterThanOrEqual(0);
    });

    test("should handle deadline in the past (< 20 days)", () => {
        const oppPastDeadline = {
            ...fullOpp,
            deadline: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
        };
        const oppFutureDeadline = {
            ...fullOpp,
            deadline: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
        };

        const scorePast = calculateMatchScore(fullUser, oppPastDeadline);
        const scoreFuture = calculateMatchScore(fullUser, oppFutureDeadline);

        // Future deadline should get bonus points
        expect(scoreFuture).toBeGreaterThan(scorePast);
    });

    test("should return a number (not NaN)", () => {
        const score = calculateMatchScore(fullUser, fullOpp);
        expect(typeof score).toBe("number");
        expect(Number.isNaN(score)).toBe(false);
    });
});
