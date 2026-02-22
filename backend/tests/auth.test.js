import { jest } from "@jest/globals";

// Set JWT_SECRET for tests
process.env.JWT_SECRET = "test_secret_key_for_jest";

// Mock the userService module before importing the controller
const mockCreateUser = jest.fn();
const mockGetUserByEmail = jest.fn();

jest.unstable_mockModule("../services/userService.js", () => ({
    createUser: mockCreateUser,
    getUserByEmail: mockGetUserByEmail,
}));

// Dynamic import AFTER mocking
const { register, login } = await import("../controllers/authController.js");

describe("Auth Controller", () => {
    let req, res;

    beforeEach(() => {
        req = { body: {} };
        res = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
        };
        jest.clearAllMocks();
    });

    describe("register", () => {
        test("should register a new user successfully with name field", async () => {
            req.body = {
                email: "test@example.com",
                password: "TestPass123!",
                name: "Test User",
                role: "student",
            };

            mockGetUserByEmail.mockResolvedValue(null);
            mockCreateUser.mockResolvedValue({
                id: "test@example.com",
                name: "Test User",
                email: "test@example.com",
                role: "student",
            });

            await register(req, res);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Registered successfully",
                    userId: "test@example.com",
                })
            );
        });

        test("should accept fullName as alias for name", async () => {
            req.body = {
                email: "test@example.com",
                password: "TestPass123!",
                fullName: "Test User",
                role: "student",
            };

            mockGetUserByEmail.mockResolvedValue(null);
            mockCreateUser.mockResolvedValue({
                id: "test@example.com",
                name: "Test User",
                email: "test@example.com",
                role: "student",
            });

            await register(req, res);

            expect(mockCreateUser).toHaveBeenCalledWith(
                expect.objectContaining({ name: "Test User" })
            );
        });

        test("should accept username as alias for name", async () => {
            req.body = {
                email: "test@example.com",
                password: "TestPass123!",
                username: "testuser",
                role: "student",
            };

            mockGetUserByEmail.mockResolvedValue(null);
            mockCreateUser.mockResolvedValue({
                id: "test@example.com",
                name: "testuser",
                email: "test@example.com",
                role: "student",
            });

            await register(req, res);

            expect(mockCreateUser).toHaveBeenCalledWith(
                expect.objectContaining({ name: "testuser" })
            );
        });

        test("should return 400 if user already exists", async () => {
            req.body = {
                email: "existing@example.com",
                password: "TestPass123!",
                name: "Existing",
            };

            mockGetUserByEmail.mockResolvedValue({ email: "existing@example.com" });

            await register(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.status().json).toHaveBeenCalledWith({ error: "User already exists" });
        });

        test("should return 500 on service error", async () => {
            req.body = {
                email: "test@example.com",
                password: "TestPass123!",
                name: "Test",
            };

            mockGetUserByEmail.mockRejectedValue(new Error("DB connection failed"));

            await register(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });
    });

    describe("login", () => {
        test("should login successfully with correct credentials", async () => {
            const bcrypt = await import("bcryptjs");
            const hashedPassword = await bcrypt.default.hash("TestPass123!", 10);

            req.body = {
                email: "test@example.com",
                password: "TestPass123!",
            };

            mockGetUserByEmail.mockResolvedValue({
                id: "test@example.com",
                name: "Test User",
                email: "test@example.com",
                password: hashedPassword,
                role: "student",
            });

            await login(req, res);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    token: expect.any(String),
                    user: expect.objectContaining({
                        id: "test@example.com",
                        email: "test@example.com",
                    }),
                })
            );
        });

        test("should return 404 if user not found", async () => {
            req.body = {
                email: "nobody@example.com",
                password: "TestPass123!",
            };

            mockGetUserByEmail.mockResolvedValue(null);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("should return 401 on wrong password", async () => {
            const bcrypt = await import("bcryptjs");
            const hashedPassword = await bcrypt.default.hash("CorrectPass!", 10);

            req.body = {
                email: "test@example.com",
                password: "WrongPass!",
            };

            mockGetUserByEmail.mockResolvedValue({
                id: "test@example.com",
                email: "test@example.com",
                password: hashedPassword,
                role: "student",
            });

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(401);
        });
    });
});
