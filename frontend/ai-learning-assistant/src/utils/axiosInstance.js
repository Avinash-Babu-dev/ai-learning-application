import axios from "axios";
import { BASE_URL } from "./apiPaths";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 80000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

//Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");
    if (accessToken) {
      console.log("🔐 Token being sent:", accessToken.substring(0, 20) + "...");
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    
    // CRITICAL: Don't override Content-Type for FormData
    // Let browser set it automatically with boundary
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
      console.log('📦 FormData detected - Content-Type will be set automatically');
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

//response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;
      
      // Handle 401 Unauthorized - token expired or invalid
      if (status === 401) {
        console.error("❌ Unauthorized - clearing token and redirecting to login");
        localStorage.removeItem('token');
        window.location.href = '/login';
      } 
      // Handle 500 Server Error
      else if (status === 500) {
        console.error("❌ Server error, please try again");
      }
    } 
    // Handle timeout
    else if (error.code === "ECONNABORTED") {
      console.error("❌ Request timeout. Please try again");
    }
    // Handle network errors
    else if (!error.response) {
      console.error("❌ Network error - please check your connection");
    }
    
    return Promise.reject(error);
  },
);
export default axiosInstance;
