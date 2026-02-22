import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import { db } from "./config/firebase.js";

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

import authRoutes from "./routes/authRoutes.js";
import opportunityRoutes from "./routes/opportunityRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/admin", adminRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running" });
});

// Firestore diagnostic endpoint
app.get("/api/firestore-test", async (req, res) => {
  try {
    console.log("Testing Firestore connection...");

    // Test 1: Create a test document
    const testRef = db.collection("_diagnostic_test").doc("test_" + Date.now());
    await testRef.set({
      timestamp: new Date(),
      test: "success"
    });
    console.log("✓ Write operation successful");

    // Test 2: Read the document back
    const doc = await testRef.get();
    if (doc.exists) {
      console.log("✓ Read operation successful");
    }

    // Test 3: List all collections
    const collections = await db.listCollections();
    console.log("✓ Available collections:", collections.map(c => c.id));

    res.json({
      status: "OK",
      message: "Firestore is working correctly",
      collections: collections.map(c => c.id),
      testDocument: doc.data()
    });
  } catch (err) {
    console.error("Firestore test error:", err);
    res.status(500).json({
      status: "ERROR",
      message: err.message,
      code: err.code,
      fullError: err.toString(),
      suggestion: "Make sure Firestore is enabled in your Firebase project and the service account has proper permissions"
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: err.message, details: err.stack });
});

app.listen(5000, () => console.log("Server running on port 5000"));