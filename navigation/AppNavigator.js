import React from 'react';
import { useAuth } from '../context/AuthContext';
import OnboardingScreen from '../screens/OnBoardingScreen.js';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const AppNavigator = () => {
  const { user, loading, onboardingCompleted } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  if (!onboardingCompleted) {
    return <OnboardingScreen />;
  }

  if (!user) {
    return <AuthNavigator />;
  }

  return <MainNavigator />;
};

export default AppNavigator;