// ==============================================================================
// STATISTICS UTILITIES - Advanced Data Analysis Functions
// ==============================================================================
// LEARNING: This file contains functions for analyzing transaction data
// WHY: Generate insights about spending patterns, trends, and summaries

import { DEFAULT_CATEGORIES } from '../constants/categories';

// ==============================================================================
// CATEGORY ANALYSIS
// ==============================================================================

// Get spending by category
// LEARNING: Returns an array of {category, total, count, percentage}
export const getSpendingByCategory = (transactions) => {
  // Filter only expenses
  const expenses = transactions.filter(t => t.type === 'expense');

  if (expenses.length === 0) {
    return [];
  }

  // Calculate total expenses for percentage calculation
  const totalExpenses = expenses.reduce((sum, t) => sum + Number(t.amount), 0);

  // Group expenses by category
  // LEARNING: reduce() to create an object with category totals
  const categoryTotals = expenses.reduce((acc, transaction) => {
    const category = transaction.category;
    const amount = Number(transaction.amount);

    if (!acc[category]) {
      acc[category] = {
        total: 0,
        count: 0,
      };
    }

    acc[category].total += amount;
    acc[category].count += 1;

    return acc;
  }, {});

  // Convert to array and add category info
  const categoryArray = Object.keys(categoryTotals).map(categoryId => {
    const categoryData = DEFAULT_CATEGORIES.find(c => c.id === categoryId);
    const total = categoryTotals[categoryId].total;
    const count = categoryTotals[categoryId].count;

    return {
      id: categoryId,
      name: categoryData?.name || categoryId,
      icon: categoryData?.icon || '📌',
      total: total,
      count: count,
      percentage: (total / totalExpenses) * 100,
    };
  });

  // Sort by total (highest first)
  return categoryArray.sort((a, b) => b.total - a.total);
};

// Get top spending categories
export const getTopCategories = (transactions, limit = 3) => {
  const categoryData = getSpendingByCategory(transactions);
  return categoryData.slice(0, limit);
};

// ==============================================================================
// TIME-BASED ANALYSIS
// ==============================================================================

// Get transactions for current month
export const getTransactionsThisMonth = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return transactions.filter(transaction => {
    const date = new Date(transaction.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });
};

// Get transactions for a specific month/year
export const getTransactionsByMonth = (transactions, month, year) => {
  return transactions.filter(transaction => {
    const date = new Date(transaction.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });
};

// Get transactions for current week
export const getTransactionsThisWeek = (transactions) => {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  return transactions.filter(transaction => {
    const date = new Date(transaction.date);
    return date >= weekAgo && date <= now;
  });
};

// Get daily average spending
export const getDailyAverage = (transactions, days = 30) => {
  const now = new Date();
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  const recentExpenses = transactions.filter(t => {
    return t.type === 'expense' && new Date(t.date) >= startDate;
  });

  const total = recentExpenses.reduce((sum, t) => sum + Number(t.amount), 0);

  return total / days;
};

// ==============================================================================
// TREND ANALYSIS
// ==============================================================================

// Compare current month to previous month
export const getMonthlyComparison = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const currentMonthTransactions = getTransactionsByMonth(transactions, currentMonth, currentYear);
  const prevMonthTransactions = getTransactionsByMonth(transactions, prevMonth, prevYear);

  const currentIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const currentExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const prevIncome = prevMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const prevExpenses = prevMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return {
    current: {
      income: currentIncome,
      expenses: currentExpenses,
      balance: currentIncome - currentExpenses,
    },
    previous: {
      income: prevIncome,
      expenses: prevExpenses,
      balance: prevIncome - prevExpenses,
    },
    change: {
      income: currentIncome - prevIncome,
      expenses: currentExpenses - prevExpenses,
      balance: (currentIncome - currentExpenses) - (prevIncome - prevExpenses),
    },
    percentageChange: {
      income: prevIncome > 0 ? ((currentIncome - prevIncome) / prevIncome) * 100 : 0,
      expenses: prevExpenses > 0 ? ((currentExpenses - prevExpenses) / prevExpenses) * 100 : 0,
    },
  };
};

// ==============================================================================
// SUMMARY STATISTICS
// ==============================================================================

// Get comprehensive statistics
export const getStatistics = (transactions) => {
  const income = transactions.filter(t => t.type === 'income');
  const expenses = transactions.filter(t => t.type === 'expense');

  const totalIncome = income.reduce((sum, t) => sum + Number(t.amount), 0);
  const totalExpenses = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
  const balance = totalIncome - totalExpenses;

  const thisMonth = getTransactionsThisMonth(transactions);
  const thisMonthIncome = thisMonth
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const thisMonthExpenses = thisMonth
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate average transaction amounts
  const avgIncome = income.length > 0 ? totalIncome / income.length : 0;
  const avgExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  // Find largest transactions
  const largestIncome = income.length > 0
    ? income.reduce((max, t) => Number(t.amount) > Number(max.amount) ? t : max, income[0])
    : null;

  const largestExpense = expenses.length > 0
    ? expenses.reduce((max, t) => Number(t.amount) > Number(max.amount) ? t : max, expenses[0])
    : null;

  return {
    overall: {
      totalIncome,
      totalExpenses,
      balance,
      transactionCount: transactions.length,
      incomeCount: income.length,
      expenseCount: expenses.length,
    },
    averages: {
      avgIncome,
      avgExpense,
      dailyAverage: getDailyAverage(transactions, 30),
    },
    thisMonth: {
      income: thisMonthIncome,
      expenses: thisMonthExpenses,
      balance: thisMonthIncome - thisMonthExpenses,
      count: thisMonth.length,
    },
    extremes: {
      largestIncome,
      largestExpense,
    },
  };
};

// ==============================================================================
// CHART DATA PREPARATION
// ==============================================================================

// Prepare data for pie chart
export const preparePieChartData = (transactions) => {
  const categoryData = getSpendingByCategory(transactions);

  // Limit to top 5 categories, group rest as "Other"
  const topCategories = categoryData.slice(0, 5);
  const otherCategories = categoryData.slice(5);

  const chartData = topCategories.map(cat => ({
    label: cat.name,
    value: cat.total,
    percentage: cat.percentage,
    color: getCategoryColor(cat.id),
  }));

  if (otherCategories.length > 0) {
    const otherTotal = otherCategories.reduce((sum, cat) => sum + cat.total, 0);
    const totalExpenses = categoryData.reduce((sum, cat) => sum + cat.total, 0);

    chartData.push({
      label: 'Other',
      value: otherTotal,
      percentage: (otherTotal / totalExpenses) * 100,
      color: '#999',
    });
  }

  return chartData;
};

// Get color for category (simple color mapping)
const getCategoryColor = (categoryId) => {
  const colors = {
    food: '#FF6384',
    transport: '#36A2EB',
    entertainment: '#FFCE56',
    utilities: '#4BC0C0',
    shopping: '#9966FF',
    health: '#FF9F40',
    salary: '#4CAF50',
    other: '#999',
  };

  return colors[categoryId] || '#999';
};

// ==============================================================================
// PHASE 7 LEARNING NOTES
// ==============================================================================
//
// 1. REDUCE() FOR GROUPING DATA
//
//    const grouped = array.reduce((acc, item) => {
//      if (!acc[item.category]) {
//        acc[item.category] = { total: 0, count: 0 };
//      }
//      acc[item.category].total += item.amount;
//      return acc;
//    }, {});
//
//    - Accumulator (acc) builds up result object
//    - Start with empty object {}
//    - For each item, add to appropriate category
//    - Returns final grouped object
//
//    WHY: Group transactions by category, calculate totals per category
//
// 2. OBJECT.KEYS() AND OBJECT.VALUES()
//
//    const obj = { a: 1, b: 2, c: 3 };
//    Object.keys(obj)    // ['a', 'b', 'c']
//    Object.values(obj)  // [1, 2, 3]
//    Object.entries(obj) // [['a', 1], ['b', 2], ['c', 3]]
//
//    WHY: Convert objects to arrays for .map(), .filter(), etc.
//
// 3. DATE ARITHMETIC
//
//    const now = new Date();
//    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
//
//    - getTime() returns milliseconds since epoch
//    - 1000 ms = 1 second
//    - 60 seconds = 1 minute
//    - 60 minutes = 1 hour
//    - 24 hours = 1 day
//    - 7 days = 1 week
//
//    WHY: Filter transactions by time period
//
// 4. PERCENTAGE CALCULATIONS
//
//    const percentage = (part / whole) * 100;
//
//    Example: $50 out of $200 = (50/200) * 100 = 25%
//
// 5. FINDING MAX/MIN WITH REDUCE
//
//    const largest = array.reduce((max, item) => {
//      return item.value > max.value ? item : max;
//    }, array[0]);
//
//    - Compare each item to current max
//    - Return the larger one
//    - Start with first item as initial max
//
// 6. SLICE() FOR LIMITING ARRAYS
//
//    array.slice(0, 5)  // First 5 items
//    array.slice(5)     // All items after first 5
//
//    - Creates new array (doesn't modify original)
//    - slice(start, end) - end is exclusive
//    - slice(start) - from start to end
//
// 7. COMPLEX DATA TRANSFORMATIONS
//
//    const result = Object.keys(grouped)
//      .map(key => ({
//        id: key,
//        ...grouped[key],
//        percentage: calculate(grouped[key].total)
//      }))
//      .sort((a, b) => b.total - a.total);
//
//    - Chain multiple transformations
//    - Object → Array → Transform → Sort
//    - Functional programming style
//
// ==============================================================================
