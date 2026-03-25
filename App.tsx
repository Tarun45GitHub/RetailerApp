import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';

// Import your screen components
import Dashboard from './src/screens/Dashboard';
import ProfileScreen from './src/screens/ProfileScreen';
import SupportScreen from './src/screens/SupportScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Import the Navbar component
import Navbar from './src/components/Navbar'; 

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'profile':
        return <ProfileScreen />;
      case 'support':
        return <SupportScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <View style={styles.container}>
      {renderCurrentScreen()}
      <Navbar 
        currentScreen={currentScreen} 
        onNavigate={handleNavigate} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
