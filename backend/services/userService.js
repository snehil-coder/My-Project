import { db } from "../config/firebase.js";
import bcrypt from "bcryptjs";

const usersCollection = db.collection("users");

export const createUser = async (userData) => {
  try {
    const { email, password, name, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);

    const docRef = usersCollection.doc(email);
    const newUser = {
      email,
      name,
      password: hashedPassword,
      role: role || "student",
      onboarding: {
        opportunityType: "",
        field: "",
        subField: "",
        year: "",
        cgpa: 0,
        skills: [],
        careerGoal: "",
        locationPrefs: {},
        profileCompletion: 0,
      },
      createdAt: new Date(),
    };

    await docRef.set(newUser);
    return { id: email, ...newUser };
  } catch (err) {
    console.error("Error creating user:", err);
    if (err.code === 5 || err.message.includes("NOT_FOUND")) {
      throw new Error("Firestore database not accessible. Please ensure Firestore is enabled in your Firebase project.");
    }
    throw err;
  }
};

export const getUserByEmail = async (email) => {
  try {
    const doc = await usersCollection.doc(email).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  } catch (err) {
    console.error("Error getting user by email:", err);
    if (err.code === 5 || err.message.includes("NOT_FOUND")) {
      throw new Error("Firestore database not accessible. Please ensure Firestore is enabled in your Firebase project.");
    }
    throw err;
  }
};

export const getUserById = async (userId) => {
  try {
    const doc = await usersCollection.doc(userId).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  } catch (err) {
    console.error("Error getting user by ID:", err);
    throw err;
  }
};

export const updateUser = async (userId, updateData) => {
  try {
    await usersCollection.doc(userId).update(updateData);
    const updated = await usersCollection.doc(userId).get();
    return { id: updated.id, ...updated.data() };
  } catch (err) {
    console.error("Error updating user:", err);
    throw err;
  }
};

export const getAllUsers = async () => {
  try {
    const snapshot = await usersCollection.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error("Error getting all users:", err);
    throw err;
  }
};
