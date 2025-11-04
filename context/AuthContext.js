import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth } from '../firebaseConfig.js';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { getItem, setItem, removeItem } from '../utils/storageHelpers.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);

  useEffect(() => {
    checkOnboardingStatus();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const status = await getItem('onboardingCompleted');
      setOnboardingCompleted(status === 'true');
    } catch (error) {
      console.log('Error checking onboarding status:', error);
    }
  };

  const completeOnboarding = async () => {
    try {
      await setItem('onboardingCompleted', 'true');
      setOnboardingCompleted(true);
    } catch (error) {
      console.log('Error completing onboarding:', error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      await removeItem('userToken');
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  const value = {
    user,
    loading,
    onboardingCompleted,
    completeOnboarding,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};