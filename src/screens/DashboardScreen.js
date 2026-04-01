import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES, getCategoryById } from '../utils/categories';
import { formatCurrency } from '../utils/helpers';
import MonthPicker from '../components/MonthPicker';
import SummaryCard from '../components/SummaryCard';

const screenWidth = Dimensions.get('window').width;

export default function DashboardScreen() {
  const { getFilteredExpenses, getCategoryTotals, getMonthTotal } = useExpenses();
  const total = getMonthTotal();
  const categoryTotals = getCategoryTotals();
  const expenses = getFilteredExpenses();

  const chartData = Object.entries(categoryTotals)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => {
      const cat = getCategoryById(key);
      return { name: cat.name, amount: value, color: cat.color, legendFontColor: '#999', legendFontSize: 12 };
    });

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const avgPerDay = expenses.length > 0 ? total / new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <MonthPicker />

      <View style={styles.section}>
        <SummaryCard title="Total Spent" amount={total} icon="wallet" color="#BB86FC" subtitle={`${expenses.length} transactions`} />

        <View style={styles.row}>
          <View style={styles.half}>
            <SummaryCard title="Daily Average" amount={avgPerDay} icon="trending-up" color="#4ECDC4" />
          </View>
          <View style={styles.half}>
            <SummaryCard
              title="Top Category"
              amount={topCategory ? topCategory[1] : 0}
              icon={topCategory ? getCategoryById(topCategory[0]).icon : 'help'}
              color={topCategory ? getCategoryById(topCategory[0]).color : '#888'}
              subtitle={topCategory ? getCategoryById(topCategory[0]).name : 'None'}
            />
          </View>
        </View>
      </View>

      {chartData.length > 0 && (
        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Spending Breakdown</Text>
          <PieChart
            data={chartData}
            width={screenWidth - 32}
            height={200}
            chartConfig={{ color: () => '#fff' }}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="0"
            absolute
          />
        </View>
      )}

      {expenses.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📊</Text>
          <Text style={styles.emptyText}>No expenses this month</Text>
          <Text style={styles.emptySubtext}>Tap + to add your first expense</Text>
        </View>
      )}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  section: { paddingHorizontal: 16, marginTop: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  half: { width: '48%' },
  chartContainer: { marginHorizontal: 16, marginTop: 16, backgroundColor: '#1E1E2E', borderRadius: 16, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#E0E0E0', marginBottom: 12 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#E0E0E0' },
  emptySubtext: { fontSize: 14, color: '#888', marginTop: 4 },
});
