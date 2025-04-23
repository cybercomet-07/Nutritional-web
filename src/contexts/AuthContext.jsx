import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  const signup = async (email, password) => {
    // Simulate signup
    const user = { email, id: Date.now().toString() };
    setCurrentUser(user);
    return user;
  };

  const login = async (email, password) => {
    // Simulate login
    const user = { email, id: Date.now().toString() };
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    signup,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
} 