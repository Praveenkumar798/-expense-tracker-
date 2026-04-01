import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/categories';
import * as Haptics from 'expo-haptics';

export default function AddExpenseScreen({ navigation, route }) {
  const { addExpense, updateExpense, deleteExpense } = useExpenses();
  const editing = route.params?.expense;

  const [amount, setAmount] = useState(editing ? String(editing.amount) : '');
  const [category, setCategory] = useState(editing ? editing.category : '');
  const [note, setNote] = useState(editing ? editing.note || '' : '');
  const [date, setDate] = useState(editing ? editing.date : new Date().toISOString().split('T')[0]);

  const handleSave = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }
    if (!category) {
      Alert.alert('Select Category', 'Please select a category');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (editing) {
      updateExpense({ ...editing, amount: Number(amount), category, note, date });
    } else {
      addExpense({ amount: Number(amount), category, note, date });
    }
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Delete this expense?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteExpense(editing.id); navigation.goBack(); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Amount (₹)</Text>
      <TextInput
        style={styles.amountInput}
        value={amount}
        onChangeText={setAmount}
        placeholder="0.00"
        placeholderTextColor="#555"
        keyboardType="decimal-pad"
        autoFocus
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryGrid}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catBtn, category === cat.id && { backgroundColor: cat.color + '30', borderColor: cat.color }]}
            onPress={() => { setCategory(cat.id); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
          >
            <Ionicons name={cat.icon} size={24} color={category === cat.id ? cat.color : '#888'} />
            <Text style={[styles.catText, category === cat.id && { color: cat.color }]}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Date</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor="#555" />

      <Text style={styles.label}>Note (optional)</Text>
      <TextInput
        style={[styles.input, styles.noteInput]}
        value={note}
        onChangeText={setNote}
        placeholder="What was this for?"
        placeholderTextColor="#555"
        multiline
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
        <Ionicons name="checkmark" size={22} color="#fff" />
        <Text style={styles.saveBtnText}>{editing ? 'Update Expense' : 'Add Expense'}</Text>
      </TouchableOpacity>

      {editing && (
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete} activeOpacity={0.8}>
          <Ionicons name="trash" size={20} color="#FF6B6B" />
          <Text style={styles.deleteBtnText}>Delete Expense</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#BB86FC', marginBottom: 8, marginTop: 20 },
  amountInput: { backgroundColor: '#1E1E2E', borderRadius: 16, padding: 20, fontSize: 32, fontWeight: '800', color: '#E0E0E0', textAlign: 'center' },
  input: { backgroundColor: '#1E1E2E', borderRadius: 16, padding: 16, fontSize: 16, color: '#E0E0E0' },
  noteInput: { minHeight: 80, textAlignVertical: 'top' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  catBtn: { width: '23%', alignItems: 'center', paddingVertical: 14, backgroundColor: '#1E1E2E', borderRadius: 14, marginBottom: 8, borderWidth: 2, borderColor: 'transparent' },
  catText: { fontSize: 11, color: '#888', marginTop: 4, fontWeight: '600' },
  saveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#BB86FC', borderRadius: 16, padding: 18, marginTop: 30 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#fff', marginLeft: 8 },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 16, padding: 16, marginTop: 12, borderWidth: 1, borderColor: '#FF6B6B30' },
  deleteBtnText: { fontSize: 15, fontWeight: '600', color: '#FF6B6B', marginLeft: 8 },
});
