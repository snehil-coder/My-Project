import { db } from "./firebase.js";

const connectDB = async () => {
  try {
    console.log("Initializing Firestore...");
    
    // Test Firestore connection by attempting to read from a test document
    try {
      const testRef = db.collection("_connection_test").doc("test");
      await testRef.get(); // Attempt to get a document to verify connection
      console.log("Firestore Connected Successfully");
    } catch (firestoreErr) {
      console.warn("Firestore connection test warning (this may be normal if collection doesn't exist):", firestoreErr.message);
      
      // If it's a NOT_FOUND error, it might be because collection doesn't exist, which is OK
      if (firestoreErr.code === 5 || firestoreErr.message.includes("NOT_FOUND")) {
        console.log("Firestore is accessible (collection doesn't exist yet, which is normal)");
      } else {
        throw firestoreErr;
      }
    }
  } catch (err) {
    console.error("Firestore Initialization Error:", err.message);
    console.error("Error Code:", err.code);
    console.error("Full Error:", err);
    if (err.message.includes("NOT_FOUND") || err.message.includes("permission denied")) {
      console.error("\nPossible causes:");
      console.error("1. Firestore database is not enabled in your Firebase project");
      console.error("2. The service account doesn't have proper permissions");
      console.error("3. The Firebase project ID in the credentials doesn't match");
      console.error("\nPlease ensure:");
      console.error("- Firestore is enabled in your Firebase console");
      console.error("- The service account JSON has the correct credentials");
      console.error("- Check your Firebase project settings");
    }
    // Continue anyway - connection will fail when actually needed
  }
};

export default connectDB;
