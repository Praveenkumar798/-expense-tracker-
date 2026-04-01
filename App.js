import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ExpenseProvider } from './src/context/ExpenseContext';
import DashboardScreen from './src/screens/DashboardScreen';
import ExpensesScreen from './src/screens/ExpensesScreen';
import CategoriesScreen from './src/screens/CategoriesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AddExpenseScreen from './src/screens/AddExpenseScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'pie-chart' : 'pie-chart-outline';
          else if (route.name === 'Expenses') iconName = focused ? 'list' : 'list-outline';
          else if (route.name === 'Categories') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Settings') iconName = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#BB86FC',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          backgroundColor: '#1A1A2E',
          borderTopColor: '#2A2A3E',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 88,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerStyle: { backgroundColor: '#121212' },
        headerTintColor: '#E0E0E0',
        headerTitleStyle: { fontWeight: '700' },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ headerTitle: '💰 Dashboard' }} />
      <Tab.Screen name="Expenses" component={ExpensesScreen} options={{ headerTitle: '📝 Expenses' }} />
      <Tab.Screen name="Categories" component={CategoriesScreen} options={{ headerTitle: '📂 Categories' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerTitle: '⚙️ Settings' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Stack.Navigator>
          <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen
            name="AddExpense"
            component={AddExpenseScreen}
            options={({ route }) => ({
              headerTitle: route.params?.expense ? '✏️ Edit Expense' : '➕ New Expense',
              headerStyle: { backgroundColor: '#121212' },
              headerTintColor: '#BB86FC',
              headerTitleStyle: { fontWeight: '700', color: '#E0E0E0' },
              presentation: 'modal',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ExpenseProvider>
  );
}
