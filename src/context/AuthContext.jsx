import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const signup = async (email, password) => {
    // Implement signup logic here
    // This is a placeholder implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser({ email });
        resolve();
      }, 1000);
    });
  };

  const login = async (email, password) => {
    // Implement login logic here
    // This is a placeholder implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser({ email });
        resolve();
      }, 1000);
    });
  };

  const logout = async () => {
    // Implement logout logic here
    setUser(null);
  };

  const updateUserProfile = async (profileData) => {
    // Implement profile update logic here
    // This is a placeholder implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser(prev => ({
          ...prev,
          profile: profileData
        }));
        resolve();
      }, 1000);
    });
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider; 