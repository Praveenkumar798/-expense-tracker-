import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/categories';
import CategoryCard from '../components/CategoryCard';
import MonthPicker from '../components/MonthPicker';

export default function CategoriesScreen({ navigation }) {
  const { getCategoryTotals, getMonthTotal } = useExpenses();
  const totals = getCategoryTotals();
  const monthTotal = getMonthTotal();

  const categoriesWithData = CATEGORIES.map(cat => ({
    ...cat,
    total: totals[cat.id] || 0,
    percentage: monthTotal > 0 ? ((totals[cat.id] || 0) / monthTotal) * 100 : 0,
  })).sort((a, b) => b.total - a.total);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <MonthPicker />
      <View style={styles.grid}>
        {categoriesWithData.map(cat => (
          <CategoryCard
            key={cat.id}
            category={cat}
            total={cat.total}
            percentage={cat.percentage}
            onPress={() => navigation.navigate('Expenses')}
          />
        ))}
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 16 },
});
