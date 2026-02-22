import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { mockDb } from "./mockDb.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serviceAccountPath = path.join(__dirname, "oppurtunest-504a5-firebase-adminsdk-fbsvc-72e38eb2d2.json");

let db = null;

if (!fs.existsSync(serviceAccountPath)) {
  console.warn(`Firebase service account file not found at: ${serviceAccountPath}`);
  console.warn("Using mock database for testing...");
  db = mockDb;
} else {
  const serviceAccount = JSON.parse(
    fs.readFileSync(serviceAccountPath, "utf8")
  );

  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log("Firebase initialized successfully");
    db = admin.firestore();
  } catch (err) {
    console.error("Firebase initialization error:", err.message);
    console.warn("Using mock database as fallback for testing...");
    db = mockDb;
  }
}

export { db };
export default db;