import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/helpers';

export default function SummaryCard({ title, amount, icon, color, subtitle }) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.amount, { color }]}>{formatCurrency(amount)}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#1E1E2E', borderRadius: 16, padding: 16, borderLeftWidth: 4, marginBottom: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  title: { fontSize: 13, color: '#888', fontWeight: '500' },
  amount: { fontSize: 24, fontWeight: '800', marginTop: 4 },
  subtitle: { fontSize: 12, color: '#666', marginTop: 4 },
});
