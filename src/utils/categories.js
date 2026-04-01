export const CATEGORIES = [
  { id: 'food', name: 'Food', icon: 'fast-food', color: '#FF6B6B' },
  { id: 'transport', name: 'Transport', icon: 'car', color: '#4ECDC4' },
  { id: 'shopping', name: 'Shopping', icon: 'cart', color: '#45B7D1' },
  { id: 'bills', name: 'Bills', icon: 'flash', color: '#FFA726' },
  { id: 'entertainment', name: 'Entertainment', icon: 'film', color: '#AB47BC' },
  { id: 'health', name: 'Health', icon: 'medkit', color: '#66BB6A' },
  { id: 'education', name: 'Education', icon: 'book', color: '#5C6BC0' },
  { id: 'other', name: 'Other', icon: 'cube', color: '#78909C' },
];
export const getCategoryById = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[7];
export const getCategoryColor = (id) => getCategoryById(id).color;
