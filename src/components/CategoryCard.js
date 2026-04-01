import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/helpers';

export default function CategoryCard({ category, total, percentage, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconBox, { backgroundColor: category.color + '20' }]}>
        <Ionicons name={category.icon} size={28} color={category.color} />
      </View>
      <Text style={styles.name}>{category.name}</Text>
      <Text style={[styles.amount, { color: category.color }]}>{formatCurrency(total)}</Text>
      <View style={styles.barBg}>
        <View style={[styles.bar, { width: `${Math.min(percentage, 100)}%`, backgroundColor: category.color }]} />
      </View>
      <Text style={styles.percent}>{percentage.toFixed(0)}%</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#1E1E2E', borderRadius: 16, padding: 16, width: '47%', marginBottom: 12, alignItems: 'center' },
  iconBox: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  name: { fontSize: 14, fontWeight: '600', color: '#E0E0E0', marginBottom: 4 },
  amount: { fontSize: 15, fontWeight: '700', marginBottom: 8 },
  barBg: { width: '100%', height: 4, backgroundColor: '#2A2A3E', borderRadius: 2 },
  bar: { height: 4, borderRadius: 2 },
  percent: { fontSize: 12, color: '#888', marginTop: 4 },
});
