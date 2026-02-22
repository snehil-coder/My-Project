// src/utils/api.js
import axios from "axios";

// Base URL of your backend
const BASE_URL = "http://localhost:5000/api"; // change when deploying

// Fetch all opportunities (internships + scholarships)
export const getOpportunities = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/opportunities`);
    return res.data;
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    return [];
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/login`, { email, password });
    return res.data; // { user, token }
  } catch (error) {
    console.error("Login failed:", error);
    return null;
  }
};

// Register user
export const registerUser = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/register`, userData);
    return res.data; // { user, token }
  } catch (error) {
    console.error("Registration failed:", error);
    return null;
  }
};

// Fetch single opportunity by ID
export const getOpportunityById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/opportunities/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching opportunity:", error);
    return null;
  }
};