import axiosInstance from "../utils/axiosInstance.js";
import { API_PATHS } from "../utils/apiPaths.js";

// DEBUG MODE - Set this to true to use mock data instead of API calls
const DEBUG_MODE = false; // Change to true to test without backend

// Mock authentication for development/testing
const mockLogin = async (email, password) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (!email || !password) {
    throw { message: "Email and password are required" };
  }

  // Mock successful login
  return {
    token: "mock_token_" + Date.now(),
    user: {
      id: "user_123",
      username: "testuser",
      email: email,
    },
  };
};

const mockRegister = async (username, email, password) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (!username || !email || !password) {
    throw { message: "All fields are required" };
  }

  if (username.length < 3) {
    throw { message: "Username must be at least 3 characters" };
  }

  // Mock successful registration
  return {
    token: "mock_token_" + Date.now(),
    user: {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      username: username,
      email: email,
    },
  };
};

const mockGetProfile = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Get stored user data from localStorage (set during login)
  const token = localStorage.getItem("token");
  if (!token) {
    throw { message: "No token found" };
  }

  return {
    id: "user_123",
    username: "testuser",
    email: "test@example.com",
  };
};

const login = async (email, password) => {
  try {
    if (DEBUG_MODE) {
      console.warn("⚠️ DEBUG MODE: Using mock authentication");
      return await mockLogin(email, password);
    }

    const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
      email,
      password,
    });
    console.log("Login API response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Login API error:", error.response?.data || error.message);
    throw error.response?.data || { message: "An unknown error occurred" };
  }
};

const register = async (username, email, password) => {
  try {
    if (DEBUG_MODE) {
      console.warn("⚠️ DEBUG MODE: Using mock authentication");
      return await mockRegister(username, email, password);
    }

    const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
      username,
      email,
      password,
    });
    console.log("Register API response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Register API error:", error.response?.data || error.message);
    throw error.response?.data || { message: "An unknown error occurred" };
  }
};

const getProfile = async () => {
  try {
    if (DEBUG_MODE) {
      console.warn("⚠️ DEBUG MODE: Using mock profile");
      return await mockGetProfile();
    }

    const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
    console.log("Get profile API response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Get profile API error:",
      error.response?.data || error.message,
    );
    throw error.response?.data || { message: "An unknown error occurred" };
  }
};

const updateProfile = async (userData) => {
  try {
    const response = await axiosInstance.put(
      API_PATHS.AUTH.UPDATE_PROFILE,
      userData,
    );
    return response.data;
  } catch (error) {
    console.error(
      "Update profile API error:",
      error.response?.data || error.message,
    );
    throw error.response?.data || { message: "An unknown error occurred" };
  }
};

const changePassword = async (passwords) => {
  try {
    const response = await axiosInstance.post(
      API_PATHS.AUTH.CHANGE_PASSWORD,
      passwords,
    );
    return response.data;
  } catch (error) {
    console.error(
      "Change password API error:",
      error.response?.data || error.message,
    );
    throw error.response?.data || { message: "An unknown error occurred" };
  }
};

const authService = {
  login,
  register,
  getProfile,
  updateProfile,
  changePassword,
};

export default authService;
