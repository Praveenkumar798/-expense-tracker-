import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCategoryById } from '../utils/categories';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useExpenses } from '../context/ExpenseContext';
import * as Haptics from 'expo-haptics';

export default function ExpenseItem({ expense, onEdit }) {
  const { deleteExpense } = useExpenses();
  const cat = getCategoryById(expense.category);

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert('Delete Expense', `Delete ${formatCurrency(expense.amount)} for ${cat.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(expense.id) },
    ]);
  };

  return (
    <TouchableOpacity style={styles.container} onPress={() => onEdit(expense)} onLongPress={handleDelete} activeOpacity={0.7}>
      <View style={[styles.iconBox, { backgroundColor: cat.color + '20' }]}>
        <Ionicons name={cat.icon} size={24} color={cat.color} />
      </View>
      <View style={styles.info}>
        <Text style={styles.category}>{cat.name}</Text>
        <Text style={styles.note} numberOfLines={1}>{expense.note || formatDate(expense.date)}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
        <Text style={styles.date}>{formatDate(expense.date)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E2E', marginHorizontal: 16, marginVertical: 4, padding: 16, borderRadius: 16 },
  iconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  category: { fontSize: 16, fontWeight: '600', color: '#E0E0E0' },
  note: { fontSize: 13, color: '#888', marginTop: 2 },
  right: { alignItems: 'flex-end' },
  amount: { fontSize: 16, fontWeight: '700', color: '#FF6B6B' },
  date: { fontSize: 12, color: '#666', marginTop: 2 },
});
