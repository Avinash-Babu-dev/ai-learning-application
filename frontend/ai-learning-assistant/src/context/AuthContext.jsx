import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getProfile()
        .then((data) => {
          const userData = data?.data || data;
          setUser(userData);
          setIsAuthenticated(true);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setIsAuthenticated(false);
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      console.log('✅ Login response:', data);
      
      const token = data?.token || data?.data?.token;
      const userData = data?.user || data?.data?.user || data?.data;
      
      if (!token) {
        console.error('❌ No token received from login API');
        throw new Error('Authentication failed - no token received');
      }
      
      localStorage.setItem('token', token);
      setUser(userData);
      setIsAuthenticated(true);
      
      console.log('✅ Login successful, token stored');
      return data;
    } catch (error) {
      console.error('❌ Login error in AuthContext:', error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('token');
      // Extract error message from various possible error formats
      const errorMessage = error?.error || error?.message || 'Login failed';
      throw new Error(errorMessage);
    }
  };

  const register = async (username, email, password) => {
    try {
      const data = await authService.register(username, email, password);
      console.log('✅ Register response:', data);
      
      // Backend returns token on registration, but we'll redirect to login for better UX
      // This ensures users verify they can login with their credentials
      console.log('✅ Registration successful - redirecting to login');
      return data;
    } catch (error) {
      console.error('❌ Register error in AuthContext:', error);
      // Extract error message from various possible error formats
      const errorMessage = error?.error || error?.message || 'Registration failed';
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;