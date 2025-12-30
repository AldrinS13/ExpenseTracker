// ==============================================================================
// CALCULATIONS - Utility Functions for Transaction Math
// ==============================================================================
// LEARNING: Utility files contain helper functions used across the app
// These functions don't render UI, they just process data
// WHY separate file: Reusable, testable, keeps components clean

// ==============================================================================
// CALCULATE TOTAL - Sum Transaction Amounts
// ==============================================================================
// LEARNING: This function uses reduce() - the most powerful array method!
// reduce() "reduces" an array to a single value by accumulating
export const calculateTotal = (transactions, type = null) => {
  // LEARNING: Filter by type if specified, otherwise use all transactions
  const filteredTransactions = type
    ? transactions.filter(t => t.type === type)
    : transactions;

  // LEARNING: reduce() takes two parameters:
  // 1. Callback function: (accumulator, currentItem) => newAccumulator
  // 2. Initial value: 0 (starting sum)
  return filteredTransactions.reduce((sum, transaction) => {
    // Convert amount to number and add to sum
    // LEARNING: amount might be string "50.00", Number() converts it
    return sum + Number(transaction.amount);
  }, 0); // Start with sum = 0
};

// ==============================================================================
// EXAMPLE HOW reduce() WORKS:
// ==============================================================================
// Given: [{amount: 10}, {amount: 20}, {amount: 30}]
//
// Step 1: sum = 0,  transaction = {amount: 10} → return 0 + 10 = 10
// Step 2: sum = 10, transaction = {amount: 20} → return 10 + 20 = 30
// Step 3: sum = 30, transaction = {amount: 30} → return 30 + 30 = 60
// Final result: 60

// ==============================================================================
// GET INCOME TOTAL
// ==============================================================================
// LEARNING: This is a convenience function - just calls calculateTotal with 'income'
export const getIncomeTotal = (transactions) => {
  return calculateTotal(transactions, 'income');
};

// ==============================================================================
// GET EXPENSE TOTAL
// ==============================================================================
export const getExpenseTotal = (transactions) => {
  return calculateTotal(transactions, 'expense');
};

// ==============================================================================
// GET BALANCE - Income Minus Expenses
// ==============================================================================
export const getBalance = (transactions) => {
  const income = getIncomeTotal(transactions);
  const expense = getExpenseTotal(transactions);
  return income - expense;
  // LEARNING: Positive balance = more income than expenses
  // Negative balance = spending more than earning (uh oh!)
};

// ==============================================================================
// FILTER BY DATE RANGE (for future use)
// ==============================================================================
// LEARNING: This function shows how to filter by date
// We'll use this later when we add date filtering feature
export const filterByDateRange = (transactions, startDate, endDate) => {
  return transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    return transactionDate >= startDate && transactionDate <= endDate;
  });
};

// ==============================================================================
// GET TRANSACTIONS BY CATEGORY (for future use)
// ==============================================================================
// LEARNING: Group transactions by category
// Returns an object: { food: [...], transport: [...] }
export const groupByCategory = (transactions) => {
  // LEARNING: reduce() can build objects too, not just sum numbers!
  return transactions.reduce((grouped, transaction) => {
    const category = transaction.category;

    // If this category doesn't exist in grouped object yet, create empty array
    if (!grouped[category]) {
      grouped[category] = [];
    }

    // Add this transaction to the category's array
    grouped[category].push(transaction);

    return grouped;
  }, {}); // Start with empty object {}
};

// ==============================================================================
// EXAMPLE HOW groupByCategory() WORKS:
// ==============================================================================
// Given: [
//   {category: 'food', amount: 10},
//   {category: 'transport', amount: 20},
//   {category: 'food', amount: 15}
// ]
//
// Step 1: grouped = {}
//         transaction = {category: 'food', amount: 10}
//         → grouped = { food: [{category: 'food', amount: 10}] }
//
// Step 2: grouped = { food: [...] }
//         transaction = {category: 'transport', amount: 20}
//         → grouped = { food: [...], transport: [{category: 'transport', amount: 20}] }
//
// Step 3: grouped = { food: [...], transport: [...] }
//         transaction = {category: 'food', amount: 15}
//         → grouped = { food: [{...}, {...}], transport: [...] }

// ==============================================================================
// FORMAT CURRENCY - Make Numbers Look Like Money
// ==============================================================================
// LEARNING: This formats numbers as currency with proper separators
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
  // Examples:
  // formatCurrency(1000) → "$1,000.00"
  // formatCurrency(50.5) → "$50.50"
};

// ==============================================================================
// PHASE 3 LEARNING NOTES
// ==============================================================================
//
// 1. ARRAY.reduce() - The Most Powerful Array Method
//
//    array.reduce((accumulator, currentItem) => newAccumulator, initialValue)
//
//    - accumulator: The value being built up (sum, object, array, etc.)
//    - currentItem: Current item being processed
//    - return: New accumulator value for next iteration
//    - initialValue: Starting value for accumulator
//
//    Use cases:
//    - Sum numbers: reduce((sum, item) => sum + item.amount, 0)
//    - Build object: reduce((obj, item) => {...obj, [item.id]: item}, {})
//    - Build array: reduce((arr, item) => [...arr, transform(item)], [])
//
//    WHY: More powerful than map/filter - can return anything!
//
// 2. ARRAY.filter() - Keep Only Items That Match
//
//    array.filter(item => condition)
//    - Tests each item with condition
//    - Keeps items where condition is true
//    - Returns new array (doesn't modify original)
//
//    Example:
//    [1, 2, 3, 4].filter(n => n > 2)  // [3, 4]
//    transactions.filter(t => t.type === 'income')  // Only income transactions
//
// 3. UTILITY FUNCTIONS - Organizing Code
//
//    WHY separate utility files:
//    - Reusable across multiple components
//    - Easy to test (pure functions - same input = same output)
//    - Keeps components clean (components focus on UI)
//    - Single place to fix bugs or improve logic
//
// 4. NAMED EXPORTS vs DEFAULT EXPORT
//
//    export const calculateTotal = () => { }  // Named export
//    import { calculateTotal } from './calculations'
//
//    export default MyComponent  // Default export
//    import MyComponent from './MyComponent'
//
//    WHY: Utility files have many functions, so use named exports
//
// 5. PURE FUNCTIONS - Predictable and Testable
//
//    Pure function:
//    - Same input always gives same output
//    - No side effects (doesn't modify external state)
//    - Example: calculateTotal(transactions) always returns same result
//
//    WHY: Easy to test, debug, and reason about
//
// ==============================================================================
