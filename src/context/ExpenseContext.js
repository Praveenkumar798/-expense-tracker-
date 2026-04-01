import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { saveExpenses, loadExpenses } from '../utils/storage';
import { generateId, getCurrentMonthKey } from '../utils/helpers';

const ExpenseContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_EXPENSES': return { ...state, expenses: action.payload, loading: false };
    case 'ADD_EXPENSE': return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'UPDATE_EXPENSE': return { ...state, expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e) };
    case 'DELETE_EXPENSE': return { ...state, expenses: state.expenses.filter(e => e.id !== action.payload) };
    case 'SET_MONTH': return { ...state, selectedMonth: action.payload };
    default: return state;
  }
};

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    expenses: [],
    loading: true,
    selectedMonth: getCurrentMonthKey(),
  });

  useEffect(() => {
    loadExpenses().then(data => dispatch({ type: 'SET_EXPENSES', payload: data }));
  }, []);

  useEffect(() => {
    if (!state.loading) saveExpenses(state.expenses);
  }, [state.expenses, state.loading]);

  const addExpense = (expense) => {
    dispatch({ type: 'ADD_EXPENSE', payload: { ...expense, id: generateId(), createdAt: new Date().toISOString() } });
  };
  const updateExpense = (expense) => dispatch({ type: 'UPDATE_EXPENSE', payload: expense });
  const deleteExpense = (id) => dispatch({ type: 'DELETE_EXPENSE', payload: id });
  const setMonth = (month) => dispatch({ type: 'SET_MONTH', payload: month });

  const getFilteredExpenses = () => {
    const [y, m] = state.selectedMonth.split('-').map(Number);
    return state.expenses.filter(e => {
      const d = new Date(e.date);
      return d.getFullYear() === y && d.getMonth() + 1 === m;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const getCategoryTotals = () => {
    const filtered = getFilteredExpenses();
    const totals = {};
    filtered.forEach(e => { totals[e.category] = (totals[e.category] || 0) + Number(e.amount); });
    return totals;
  };

  const getMonthTotal = () => getFilteredExpenses().reduce((s, e) => s + Number(e.amount), 0);

  return (
    <ExpenseContext.Provider value={{
      ...state, addExpense, updateExpense, deleteExpense, setMonth,
      getFilteredExpenses, getCategoryTotals, getMonthTotal,
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);
