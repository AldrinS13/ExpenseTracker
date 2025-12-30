// ==============================================================================
// useTransactions - Custom Hook for Transaction Context
// ==============================================================================
// LEARNING: Custom hooks are reusable functions that use React hooks
// WHY: Cleaner API, error handling, easier to refactor

import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';

// ==============================================================================
// useTransactions CUSTOM HOOK
// ==============================================================================
// LEARNING: Custom hooks must start with 'use' (React convention)
// This hook wraps useContext and adds error handling
const useTransactions = () => {
  // LEARNING: useContext accesses the nearest Provider value
  const context = useContext(TransactionContext);

  // LEARNING: Error handling - check if Provider exists
  // WHY: If someone uses useTransactions outside Provider, give helpful error
  if (context === undefined) {
    throw new Error(
      'useTransactions must be used within a TransactionProvider. ' +
      'Make sure your component is wrapped with <TransactionProvider>.'
    );
  }

  // Return the context value (same as using useContext directly)
  return context;
};

export default useTransactions;

// ==============================================================================
// USAGE EXAMPLE
// ==============================================================================
//
// Before (using useContext directly):
// import { useContext } from 'react';
// import { TransactionContext } from '../context/TransactionContext';
//
// const MyComponent = () => {
//   const { transactions, addTransaction } = useContext(TransactionContext);
//   // ...
// }
//
// After (using custom hook):
// import useTransactions from '../hooks/useTransactions';
//
// const MyComponent = () => {
//   const { transactions, addTransaction } = useTransactions();
//   // Much cleaner! No need to import TransactionContext
// }

// ==============================================================================
// PHASE 5 LEARNING NOTES
// ==============================================================================
//
// 1. CUSTOM HOOKS - What Are They?
//
//    Custom hooks are JavaScript functions that:
//    - Start with 'use' (React convention)
//    - Can call other hooks (useState, useEffect, useContext, etc.)
//    - Reuse stateful logic across components
//
//    Examples:
//    - useTransactions (our hook - accesses transaction context)
//    - useFetch (common pattern - handles API calls)
//    - useForm (common pattern - handles form state)
//
// 2. WHY CUSTOM HOOKS?
//
//    Benefits:
//    ✅ Reusable logic (write once, use everywhere)
//    ✅ Cleaner code (abstracts complexity)
//    ✅ Easier testing (test hook separately)
//    ✅ Better error messages (our error check)
//    ✅ Easier refactoring (change implementation in one place)
//
//    Without custom hook:
//    // Every component needs these two imports
//    import { useContext } from 'react';
//    import { TransactionContext } from '../context/TransactionContext';
//    const context = useContext(TransactionContext);
//
//    With custom hook:
//    // One clean import
//    import useTransactions from '../hooks/useTransactions';
//    const context = useTransactions();
//
// 3. ERROR HANDLING IN CUSTOM HOOKS
//
//    if (context === undefined) {
//      throw new Error('useTransactions must be used within a TransactionProvider');
//    }
//
//    WHY:
//    - Catches common mistake (forgetting Provider)
//    - Clear error message helps debugging
//    - Fails fast (better than undefined errors later)
//
//    When error is thrown:
//    ❌ Forgot Provider:
//    <App>
//      <HomeScreen />  {/* useTransactions here throws error */}
//    </App>
//
//    ✅ Has Provider:
//    <TransactionProvider>
//      <App>
//        <HomeScreen />  {/* useTransactions works! */}
//      </App>
//    </TransactionProvider>
//
// 4. CUSTOM HOOK RULES (Same as regular hooks)
//
//    ✅ Can call other hooks (useState, useEffect, useContext)
//    ✅ Must be called at top level (not in loops, conditions)
//    ✅ Can only be called from React components or other custom hooks
//
//    Example:
//    const useTransactions = () => {
//      const context = useContext(TransactionContext); // ✅ Top level
//      const [localState, setLocalState] = useState(); // ✅ Can use hooks
//      return context;
//    }
//
// 5. CUSTOM HOOKS vs UTILITY FUNCTIONS
//
//    Custom Hook (uses React hooks):
//    const useTransactions = () => {
//      return useContext(TransactionContext); // Uses React hook
//    }
//
//    Utility Function (pure JavaScript):
//    const calculateTotal = (transactions) => {
//      return transactions.reduce(...); // No hooks
//    }
//
//    WHEN TO USE EACH:
//    - Custom hook: When you need React features (state, effects, context)
//    - Utility function: When you just process data (no state)
//
// 6. NAMING CONVENTIONS
//
//    ✅ Custom hooks: use<Something>
//    - useTransactions
//    - useForm
//    - useFetch
//
//    ✅ Utility functions: <verb><Noun>
//    - calculateTotal
//    - formatCurrency
//    - filterByDate
//
//    WHY: React requires 'use' prefix for hooks (enforced by linter)
//
// 7. ADVANCED PATTERN - HOOK WITH PARAMETERS
//
//    const useFilteredTransactions = (filterType) => {
//      const { transactions } = useTransactions();
//      return transactions.filter(t => t.type === filterType);
//    }
//
//    Usage:
//    const expenses = useFilteredTransactions('expense');
//    const income = useFilteredTransactions('income');
//
//    WHY: Derived state computed in custom hook
//
// ==============================================================================
