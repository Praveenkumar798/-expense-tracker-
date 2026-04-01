import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as LocalAuthentication from 'expo-local-authentication';
import { useExpenses } from '../context/ExpenseContext';
import { formatCurrency, formatMonthYear, generateCSV } from '../utils/helpers';

export default function SettingsScreen() {
  const { expenses, getFilteredExpenses, getMonthTotal, selectedMonth } = useExpenses();
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const handleExportCSV = async () => {
    const filtered = getFilteredExpenses();
    if (filtered.length === 0) {
      Alert.alert('No Data', 'No expenses to export for this month');
      return;
    }
    const csv = generateCSV(filtered);
    const fileUri = FileSystem.documentDirectory + `expenses_${selectedMonth}.csv`;
    await FileSystem.writeAsStringAsync(fileUri, csv);

    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(fileUri, { mimeType: 'text/csv', dialogTitle: 'Export Expenses' });
    } else {
      Alert.alert('Exported', `File saved to ${fileUri}`);
    }
  };

  const handleShareSummary = async () => {
    const total = getMonthTotal();
    const month = formatMonthYear(selectedMonth);
    const msg = `📊 Expense Summary - ${month}\n\n💰 Total Spent: ${formatCurrency(total)}\n📝 Transactions: ${getFilteredExpenses().length}\n\nTracked with ExpenseTracker App`;
    await Share.share({ message: msg });
  };

  const handleBiometric = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    if (!compatible) {
      Alert.alert('Not Supported', 'Biometric authentication is not available on this device');
      return;
    }
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!enrolled) {
      Alert.alert('Not Set Up', 'Please set up biometric authentication in your device settings');
      return;
    }
    const result = await LocalAuthentication.authenticateAsync({ promptMessage: 'Authenticate to enable biometric lock' });
    if (result.success) {
      setBiometricEnabled(!biometricEnabled);
      Alert.alert('Success', biometricEnabled ? 'Biometric lock disabled' : 'Biometric lock enabled');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Export & Share</Text>

      <TouchableOpacity style={styles.item} onPress={handleExportCSV} activeOpacity={0.7}>
        <View style={[styles.iconBox, { backgroundColor: '#4ECDC420' }]}>
          <Ionicons name="document-text" size={22} color="#4ECDC4" />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>Export to CSV</Text>
          <Text style={styles.itemSubtitle}>Download current month as CSV file</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#555" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={handleShareSummary} activeOpacity={0.7}>
        <View style={[styles.iconBox, { backgroundColor: '#BB86FC20' }]}>
          <Ionicons name="share-social" size={22} color="#BB86FC" />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>Share Summary</Text>
          <Text style={styles.itemSubtitle}>Share monthly summary as text</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#555" />
      </TouchableOpacity>

      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Security</Text>

      <TouchableOpacity style={styles.item} onPress={handleBiometric} activeOpacity={0.7}>
        <View style={[styles.iconBox, { backgroundColor: '#FF6B6B20' }]}>
          <Ionicons name="finger-print" size={22} color="#FF6B6B" />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>Biometric Lock</Text>
          <Text style={styles.itemSubtitle}>{biometricEnabled ? 'Enabled - tap to disable' : 'Use Face ID / Touch ID'}</Text>
        </View>
        <View style={[styles.toggle, biometricEnabled && styles.toggleOn]}>
          <View style={[styles.toggleDot, biometricEnabled && styles.toggleDotOn]} />
        </View>
      </TouchableOpacity>

      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>About</Text>
      <View style={styles.aboutCard}>
        <Text style={styles.appName}>💰 ExpenseTracker</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.aboutText}>Built with React Native & Expo</Text>
        <Text style={styles.aboutText}>Total expenses tracked: {expenses.length}</Text>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#BB86FC', marginBottom: 12, marginTop: 8, textTransform: 'uppercase', letterSpacing: 1 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E2E', borderRadius: 16, padding: 16, marginBottom: 8 },
  iconBox: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#E0E0E0' },
  itemSubtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  toggle: { width: 48, height: 28, borderRadius: 14, backgroundColor: '#333', justifyContent: 'center', paddingHorizontal: 3 },
  toggleOn: { backgroundColor: '#BB86FC' },
  toggleDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#888' },
  toggleDotOn: { backgroundColor: '#fff', alignSelf: 'flex-end' },
  aboutCard: { backgroundColor: '#1E1E2E', borderRadius: 16, padding: 20, alignItems: 'center' },
  appName: { fontSize: 20, fontWeight: '800', color: '#E0E0E0', marginBottom: 4 },
  version: { fontSize: 14, color: '#BB86FC', marginBottom: 8 },
  aboutText: { fontSize: 13, color: '#888', marginTop: 2 },
});
