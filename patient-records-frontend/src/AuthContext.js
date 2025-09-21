import React, { createContext, useState, useEffect } from 'react';
import apiService from './services/apiService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('patientCareUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData.user);
        apiService.setToken(userData.token);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('patientCareUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await apiService.login(credentials);

      if (response.success) {
        const userData = {
          user: response.data.user,
          token: response.data.token
        };

        setUser(response.data.user);
        apiService.setToken(response.data.token);
        localStorage.setItem('patientCareUser', JSON.stringify(userData));

        return { success: true, data: response.data };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.message || 'Login failed. Please try again.'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiService.register(userData);

      if (response.success) {
        return { success: true, data: response.data };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.message || 'Registration failed. Please try again.'
      };
    }
  };

  const logout = () => {
    setUser(null);
    apiService.clearToken();
    localStorage.removeItem('patientCareUser');
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    const savedUser = JSON.parse(localStorage.getItem('patientCareUser'));
    if (savedUser) {
      const updatedData = { ...savedUser, user: updatedUser };
      localStorage.setItem('patientCareUser', JSON.stringify(updatedData));
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
