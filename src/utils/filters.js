// ==============================================================================
// FILTER & SORT UTILITIES - Transaction Filtering and Sorting Functions
// ==============================================================================
// LEARNING: This file contains pure functions for filtering and sorting
// WHY: Separate data processing logic from UI components (separation of concerns)

// ==============================================================================
// FILTER FUNCTIONS
// ==============================================================================

// Filter by transaction type (income or expense)
// LEARNING: Returns transactions matching the specified type
export const filterByType = (transactions, type) => {
  // LEARNING: If type is 'all', return all transactions
  if (type === 'all') {
    return transactions;
  }

  // LEARNING: .filter() creates new array with items that pass the test
  return transactions.filter(transaction => transaction.type === type);
};

// Filter by category
// LEARNING: Returns transactions matching the specified category
export const filterByCategory = (transactions, categoryId) => {
  // LEARNING: If category is 'all', return all transactions
  if (categoryId === 'all') {
    return transactions;
  }

  return transactions.filter(transaction => transaction.category === categoryId);
};

// Search transactions by description
// LEARNING: Returns transactions whose description contains the search query
export const searchTransactions = (transactions, searchQuery) => {
  // LEARNING: If search query is empty, return all transactions
  if (!searchQuery || searchQuery.trim() === '') {
    return transactions;
  }

  // LEARNING: Convert to lowercase for case-insensitive search
  const query = searchQuery.toLowerCase();

  return transactions.filter(transaction => {
    // LEARNING: Check if description includes the search query
    return transaction.description.toLowerCase().includes(query);
  });
};

// Filter by date range
// LEARNING: Returns transactions within the specified date range
export const filterByDateRange = (transactions, startDate, endDate) => {
  // LEARNING: If no dates provided, return all transactions
  if (!startDate && !endDate) {
    return transactions;
  }

  return transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);

    // LEARNING: Check if transaction is within date range
    if (startDate && transactionDate < new Date(startDate)) {
      return false; // Before start date
    }

    if (endDate && transactionDate > new Date(endDate)) {
      return false; // After end date
    }

    return true; // Within range
  });
};

// Combined filter function
// LEARNING: Applies all filters in sequence
export const applyFilters = (transactions, filters) => {
  // LEARNING: Start with all transactions, apply filters one by one
  let filtered = [...transactions]; // Create copy to avoid mutation

  // Apply type filter
  if (filters.type) {
    filtered = filterByType(filtered, filters.type);
  }

  // Apply category filter
  if (filters.category) {
    filtered = filterByCategory(filtered, filters.category);
  }

  // Apply search filter
  if (filters.search) {
    filtered = searchTransactions(filtered, filters.search);
  }

  // Apply date range filter
  if (filters.startDate || filters.endDate) {
    filtered = filterByDateRange(filtered, filters.startDate, filters.endDate);
  }

  return filtered;
};

// ==============================================================================
// SORT FUNCTIONS
// ==============================================================================

// Sort by date (newest first or oldest first)
// LEARNING: .sort() modifies the array, so we create a copy first
export const sortByDate = (transactions, order = 'newest') => {
  // LEARNING: Create copy to avoid mutating original array
  const sorted = [...transactions];

  return sorted.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);

    // LEARNING: sort() expects negative/0/positive to determine order
    // Newest first: b - a (larger dates first)
    // Oldest first: a - b (smaller dates first)
    if (order === 'newest') {
      return dateB - dateA; // Descending order
    } else {
      return dateA - dateB; // Ascending order
    }
  });
};

// Sort by amount (highest first or lowest first)
export const sortByAmount = (transactions, order = 'highest') => {
  const sorted = [...transactions];

  return sorted.sort((a, b) => {
    const amountA = Number(a.amount);
    const amountB = Number(b.amount);

    if (order === 'highest') {
      return amountB - amountA; // Descending order
    } else {
      return amountA - amountB; // Ascending order
    }
  });
};

// Sort transactions
// LEARNING: Main sorting function that handles different sort types
export const sortTransactions = (transactions, sortBy, order) => {
  // LEARNING: Return original if no sort specified
  if (!sortBy) {
    return transactions;
  }

  // LEARNING: Call appropriate sort function based on sortBy
  switch (sortBy) {
    case 'date':
      return sortByDate(transactions, order);
    case 'amount':
      return sortByAmount(transactions, order);
    default:
      return transactions;
  }
};

// ==============================================================================
// COMBINED FILTER AND SORT
// ==============================================================================

// Apply filters then sort
// LEARNING: This is the main function you'll use in components
export const filterAndSortTransactions = (transactions, filters, sortBy, sortOrder) => {
  // LEARNING: Step 1 - Apply all filters
  const filtered = applyFilters(transactions, filters);

  // LEARNING: Step 2 - Sort the filtered results
  const sorted = sortTransactions(filtered, sortBy, sortOrder);

  return sorted;
};

// ==============================================================================
// PHASE 6 LEARNING NOTES
// ==============================================================================
//
// 1. PURE FUNCTIONS
//
//    const result = filterByType(transactions, 'income');
//    - Takes input, returns output
//    - No side effects (doesn't modify original data)
//    - Same input always gives same output
//
//    WHY: Easy to test, easy to reason about, predictable behavior
//
// 2. ARRAY.FILTER() - Creating Filtered Arrays
//
//    const expenses = transactions.filter(t => t.type === 'expense');
//    - Creates NEW array with items that pass the test
//    - Original array unchanged
//    - Test function returns true/false for each item
//
//    Example:
//    [1, 2, 3, 4, 5].filter(n => n > 2) → [3, 4, 5]
//
// 3. ARRAY.SORT() - Sorting Arrays
//
//    const sorted = [...transactions].sort((a, b) => a.amount - b.amount);
//    - MUTATES the array! That's why we copy first with [...]
//    - Compare function returns:
//      • Negative: a comes before b
//      • 0: order unchanged
//      • Positive: b comes before a
//
//    Example:
//    [3, 1, 2].sort((a, b) => a - b) → [1, 2, 3]  // Ascending
//    [3, 1, 2].sort((a, b) => b - a) → [3, 2, 1]  // Descending
//
// 4. STRING.INCLUDES() - Searching Strings
//
//    'Hello World'.includes('World') → true
//    'Hello World'.toLowerCase().includes('world') → true
//    - Case-sensitive by default
//    - Convert to lowercase for case-insensitive search
//
// 5. DATE COMPARISON
//
//    new Date('2024-01-01') < new Date('2024-01-02') → true
//    - Dates can be compared with < > === operators
//    - Subtracting dates gives milliseconds difference
//
// 6. FUNCTION COMPOSITION - Chaining Operations
//
//    const result = sort(filter(transactions));
//    - Apply functions in sequence
//    - Output of one becomes input of next
//    - Like a pipeline: data → filter → sort → result
//
// 7. DEFAULT PARAMETERS
//
//    const sortByDate = (transactions, order = 'newest') => { }
//    - 'newest' is used if order not provided
//    - sortByDate(data) → uses 'newest'
//    - sortByDate(data, 'oldest') → uses 'oldest'
//
// 8. SWITCH STATEMENT - Multiple Conditions
//
//    switch (sortBy) {
//      case 'date':
//        return sortByDate();
//      case 'amount':
//        return sortByAmount();
//      default:
//        return transactions;
//    }
//
//    - Cleaner than multiple if-else for many conditions
//    - Each case needs 'return' or 'break'
//    - default handles unmatched values
//
// 9. SPREAD OPERATOR FOR COPYING
//
//    const copy = [...original];
//    - Creates shallow copy of array
//    - WHY: Avoid mutating original data
//    - Important for React (detects changes by reference)
//
// 10. SEPARATION OF CONCERNS
//
//     filters.js:     Pure functions for data processing
//     components:     UI and user interactions
//     context:        State management
//
//     WHY: Each file has one responsibility
//     Easy to test, maintain, and reuse
//
// ==============================================================================
