import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';

interface NavbarProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { key: 'home', label: 'Home', emoji: '🏠' },
    { key: 'profile', label: 'Profile', emoji: '👤' },
    { key: 'support', label: 'Support', emoji: '🆘' },
    { key: 'settings', label: 'Settings', emoji: '⚙️' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.navItem,
              currentScreen === item.key && styles.activeNavItem
            ]}
            onPress={() => onNavigate(item.key)}
          >
            <Text style={styles.emoji}>
              {item.emoji}
            </Text>
            <Text
              style={[
                styles.navLabel,
                currentScreen === item.key && styles.activeNavLabel
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom:20,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  activeNavItem: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  emoji: {
    fontSize: 24,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 12,
    color: '#0000',
    marginTop: 2,
    fontWeight: '500',
  },
  activeNavLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default Navbar;
