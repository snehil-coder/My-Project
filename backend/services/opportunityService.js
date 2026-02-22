import { db } from "../config/firebase.js";

const opportunitiesCollection = db.collection("opportunities");
const verificationsCollection = db.collection("verificationLogs");

export const getAllOpportunities = async () => {
  const snapshot = await opportunitiesCollection.get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const getOpportunityById = async (id) => {
  const doc = await opportunitiesCollection.doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

export const createOpportunity = async (opportunityData) => {
  const docRef = opportunitiesCollection.doc();
  const newOpportunity = {
    ...opportunityData,
    createdAt: new Date(),
  };
  await docRef.set(newOpportunity);
  return { id: docRef.id, ...newOpportunity };
};

export const updateOpportunity = async (id, updateData) => {
  await opportunitiesCollection.doc(id).update({
    ...updateData,
    updatedAt: new Date(),
  });
  const updated = await opportunitiesCollection.doc(id).get();
  return { id: updated.id, ...updated.data() };
};

export const deleteOpportunity = async (id) => {
  await opportunitiesCollection.doc(id).delete();
  return { success: true };
};

export const addVerificationLog = async (logData) => {
  const docRef = verificationsCollection.doc();
  const newLog = {
    ...logData,
    timestamp: new Date(),
  };
  await docRef.set(newLog);
  return { id: docRef.id, ...newLog };
};

export const getVerificationLogs = async () => {
  const snapshot = await verificationsCollection.get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
