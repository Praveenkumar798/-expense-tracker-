import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useExpenses } from '../context/ExpenseContext';
import { formatMonthYear, getPreviousMonth, getNextMonth, getCurrentMonthKey } from '../utils/helpers';

export default function MonthPicker() {
  const { selectedMonth, setMonth } = useExpenses();
  const isCurrentMonth = selectedMonth === getCurrentMonthKey();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setMonth(getPreviousMonth(selectedMonth))} style={styles.btn}>
        <Ionicons name="chevron-back" size={24} color="#BB86FC" />
      </TouchableOpacity>
      <Text style={styles.month}>{formatMonthYear(selectedMonth)}</Text>
      <TouchableOpacity
        onPress={() => !isCurrentMonth && setMonth(getNextMonth(selectedMonth))}
        style={[styles.btn, isCurrentMonth && styles.disabled]}
      >
        <Ionicons name="chevron-forward" size={24} color={isCurrentMonth ? '#555' : '#BB86FC'} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: '#1E1E2E', marginHorizontal: 16, marginTop: 8, borderRadius: 16 },
  btn: { padding: 8 },
  month: { fontSize: 18, fontWeight: '700', color: '#E0E0E0' },
  disabled: { opacity: 0.3 },
});
