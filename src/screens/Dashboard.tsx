import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import CarouselBanner from '../components/CarouselBanner';
import TopBar from '../components/TopBar';
import StatusCards from '../components/StatusCards';
import VideoGuide from '../components/VideoGuide';

export default function Dashboard() {
  const banners = [
    {
      id: '1',
      title: 'Special Offers',
      subtitle: 'Get 20% off on all products this week',
      backgroundColor: '#FF6B6B',
    },
    {
      id: '2',
      title: 'New Arrivals',
      subtitle: 'Check out our latest product collection',
      backgroundColor: '#4ECDC4',
    },
    {
      id: '3',
      title: 'Loyalty Program',
      subtitle: 'Earn points with every purchase',
      backgroundColor: '#45B7D1',
    },
  ];

  const statusData = [
    {
      title: 'Total Active',
      count: 1248,
      percentage: 12.5,
      color: '#4CAF50',
      icon: '✅',
    },
    {
      title: 'Total Inactive',
      count: 156,
      percentage: -8.2,
      color: '#F44336',
      icon: '❌',
    },
    {
      title: 'Installed',
      count: 892,
      percentage: 15.3,
      color: '#2196F3',
      icon: '📱',
    },
    {
      title: 'Uninstalled',
      count: 512,
      percentage: -3.7,
      color: '#FF9800',
      icon: '🗑️',
    },
  ];

  const handleSearch = (query: string) => {
    console.log('Searching for:', query);
    // Implement search functionality here
  };

  const handleProfilePress = () => {
    console.log('Profile button pressed');
    // Navigate to profile screen
  };

  const handleCardPress = (index: number) => {
    console.log('Card pressed:', statusData[index].title);
    // Handle card press action
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <TopBar 
        username="John Retailer"
        onSearch={handleSearch}
        onProfilePress={handleProfilePress}
      />

      {/* Main Content */}
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Carousel Banner Section */}
        <CarouselBanner banners={banners} />

        {/* Wallet Balance Section */}
        <View style={styles.walletSection}>
          <Text style={styles.sectionTitle}>Wallet Balance</Text>
          
          <View style={styles.walletContainer}>
            {/* Wallet 1 */}
            <View style={styles.walletCard}>
              <Text style={styles.walletLabel}>Android Wallet</Text>
              <Text style={styles.walletAmount}>₹50,000</Text>
              <Text style={styles.walletStatus}>Available Balance</Text>
            </View>

            {/* Wallet 2 */}
            <View style={styles.walletCard}>
              <Text style={styles.walletLabel}>Ios Wallet</Text>
              <Text style={styles.walletAmount}>₹5,000</Text>
              <Text style={styles.walletStatus}>Avsilable Balance</Text>
            </View>
          </View>
        </View>

        {/* Status Cards Section */}
        <StatusCards 
          data={statusData} 
          onCardPress={handleCardPress}
        />

        {/* Video Guide Section */}
       

        {/* Quick Actions Section */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          {/* First Row */}
          <View style={styles.actionsContainer}>
            {/* Manage Customer Button */}
            <TouchableOpacity style={[styles.actionButton, styles.manageCustomerButton]}>
              <Text style={styles.actionIcon}>👥</Text>
              <Text style={styles.actionButtonText}>Manage Customer</Text>
            </TouchableOpacity>

            {/* Transaction History Button */}
            <TouchableOpacity style={[styles.actionButton, styles.transactionButton]}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionButtonText}>Transaction History</Text>
            </TouchableOpacity>
          </View>

          {/* Second Row - Additional Actions */}
          
           <VideoGuide />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    flex: 1,
    marginTop: 60, // Account for top bar height
  },
  walletSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  walletContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  walletCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  walletLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  walletAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  walletStatus: {
    fontSize: 12,
    color: '#999',
  },
  quickActionsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginRight: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  manageCustomerButton: {
    borderColor: '#2196F3',
    borderWidth: 2,
  },
  transactionButton: {
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  addCustomerButton: {
    borderColor: '#FF9800',
    borderWidth: 2,
  },
  reportsButton: {
    borderColor: '#9C27B0',
    borderWidth: 2,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});
