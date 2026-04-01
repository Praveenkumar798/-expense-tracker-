import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY = '@expense_tracker_data';
export const saveExpenses = async (expenses) => {
  try { await AsyncStorage.setItem(KEY, JSON.stringify(expenses)); } catch (e) { console.error(e); }
};
export const loadExpenses = async () => {
  try { const d = await AsyncStorage.getItem(KEY); return d ? JSON.parse(d) : []; } catch (e) { return []; }
};
