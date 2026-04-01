export const formatCurrency = (a) => '₹' + Number(a).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export const formatMonthYear = (mk) => { const [y, m] = mk.split('-').map(Number); return new Date(y, m - 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); };
export const getMonthKey = (d) => { const dt = new Date(d); return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`; };
export const getCurrentMonthKey = () => getMonthKey(new Date());
export const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
export const getPreviousMonth = (mk) => { const [y, m] = mk.split('-').map(Number); return getMonthKey(new Date(y, m - 2, 1)); };
export const getNextMonth = (mk) => { const [y, m] = mk.split('-').map(Number); return getMonthKey(new Date(y, m, 1)); };
export const generateCSV = (expenses) => {
  const h = 'Date,Category,Amount,Note\n';
  return h + expenses.map(e => `${formatDate(e.date)},${e.category},${e.amount},"${e.note || ''}"`).join('\n');
};
