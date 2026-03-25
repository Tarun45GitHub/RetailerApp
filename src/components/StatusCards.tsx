import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface StatusCardProps {
  title: string;
  count: number;
  percentage?: number;
  color: string;
  icon: string;
  onPress?: () => void;
}

interface StatusCardsProps {
  data: {
    title: string;
    count: number;
    percentage?: number;
    color: string;
    icon: string;
  }[];
  onCardPress?: (index: number) => void;
}

const StatusCard: React.FC<StatusCardProps> = ({ 
  title, 
  count, 
  percentage, 
  color, 
  icon, 
  onPress 
}) => {
  return (
    <TouchableOpacity 
      style={[styles.card, { borderColor: color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Top Section - Icon and Title */}
      <View style={styles.topSection}>
        <Text style={[styles.icon, { color }]}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Middle Section - Count */}
      <View style={styles.countSection}>
        <Text style={styles.count}>{count.toLocaleString()}</Text>
      </View>

      {/* Bottom Section - Percentage */}
      {percentage !== undefined && (
        <View style={styles.bottomSection}>
          <Text style={[styles.percentage, { color }]}>
            {percentage >= 0 ? '+' : ''}{percentage}%
          </Text>
          <Text style={styles.percentageLabel}>vs last month</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const StatusCards: React.FC<StatusCardsProps> = ({ data, onCardPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Device Status Overview</Text>
      
      <View style={styles.cardsContainer}>
        {/* First Row */}
        <View style={styles.cardsRow}>
          {data.slice(0, 2).map((item, index) => (
            <StatusCard
              key={index}
              title={item.title}
              count={item.count}
              percentage={item.percentage}
              color={item.color}
              icon={item.icon}
              onPress={() => onCardPress?.(index)}
            />
          ))}
        </View>
        
        {/* Second Row */}
        <View style={styles.cardsRow}>
          {data.slice(2, 4).map((item, index) => (
            <StatusCard
              key={index + 2}
              title={item.title}
              count={item.count}
              percentage={item.percentage}
              color={item.color}
              icon={item.icon}
              onPress={() => onCardPress?.(index + 2)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  cardsContainer: {
    gap: 12,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 4,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  countSection: {
    marginBottom: 8,
  },
  count: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  bottomSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentage: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 6,
  },
  percentageLabel: {
    fontSize: 10,
    color: '#999',
  },
});

export default StatusCards;