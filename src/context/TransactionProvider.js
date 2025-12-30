// ==============================================================================
// TRANSACTION PROVIDER - Context Provider Component
// ==============================================================================
// LEARNING: This component wraps your app and provides transaction state to all children
// It's like moving all the state logic from App.js into a dedicated component

import React, { useState, useEffect } from 'react';
import { TransactionContext } from './TransactionContext';
import { loadTransactions, saveTransactions } from '../utils/storage';

// ==============================================================================
// TRANSACTION PROVIDER COMPONENT
// ==============================================================================
// LEARNING: This is a wrapper component that provides state to its children
// children is a special prop - represents whatever is wrapped by this component
const TransactionProvider = ({ children }) => {
  // ===========================================================================
  // STATE - Same as we had in App.js
  // ===========================================================================
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // ===========================================================================
  // TRANSACTION OPERATIONS - Same as we had in App.js
  // ===========================================================================

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction,
      // LEARNING: Use transaction date if provided (Phase 6), otherwise use current date
      date: transaction.date || new Date().toISOString(),
    };

    setTransactions([...transactions, newTransaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // LEARNING: We could add more functions here like:
  // const updateTransaction = (id, updates) => { ... }
  // const clearAllTransactions = () => { ... }

  // ===========================================================================
  // EFFECTS - Same as we had in App.js
  // ===========================================================================

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedTransactions = await loadTransactions();
        setTransactions(savedTransactions);
        console.log(`Loaded ${savedTransactions.length} transactions from storage`);
      } catch (error) {
        console.error('Failed to load transactions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save data when transactions change
  useEffect(() => {
    if (isLoading) return;

    const saveData = async () => {
      try {
        const success = await saveTransactions(transactions);
        if (success) {
          console.log(`Saved ${transactions.length} transactions to storage`);
        }
      } catch (error) {
        console.error('Error in save operation:', error);
      }
    };

    saveData();
  }, [transactions, isLoading]);

  // ===========================================================================
  // CONTEXT VALUE - What we provide to children
  // ===========================================================================
  // LEARNING: This object contains everything we want to share with children
  // Any component can access these values and functions using useContext
  const value = {
    // State
    transactions,
    isLoading,
    // Functions
    addTransaction,
    deleteTransaction,
  };

  // LEARNING: We could also provide derived state (calculated values):
  // totalIncome: getIncomeTotal(transactions),
  // totalExpense: getExpenseTotal(transactions),
  // But it's better to calculate in components for flexibility

  // ===========================================================================
  // RENDER - Provider with children
  // ===========================================================================
  return (
    // LEARNING: TransactionContext.Provider makes 'value' available to all children
    // Any component nested inside can access this value using useContext(TransactionContext)
    <TransactionContext.Provider value={value}>
      {children}
      {/* LEARNING: children is whatever was wrapped by <TransactionProvider>
          In our case, it will be the entire app (NavigationContainer, etc.) */}
    </TransactionContext.Provider>
  );
};

export default TransactionProvider;

// ==============================================================================
// PHASE 5 LEARNING NOTES
// ==============================================================================
//
// 1. PROVIDER PATTERN
//
//    <TransactionContext.Provider value={data}>
//      <App />
//    </TransactionContext.Provider>
//
//    - Provider component wraps your app
//    - 'value' prop contains data to share
//    - All children can access 'value' using useContext
//
// 2. THE 'children' PROP
//
//    const MyProvider = ({ children }) => {
//      return <Context.Provider value={data}>{children}</Context.Provider>
//    }
//
//    Usage:
//    <MyProvider>
//      <App />  {/* This is 'children' */}
//    </MyProvider>
//
//    - 'children' is a special React prop
//    - Contains whatever is between opening/closing tags
//    - Allows wrapper components (like our Provider)
//
// 3. VALUE OBJECT
//
//    const value = {
//      state: myState,
//      setState: setMyState,
//      doSomething: () => {}
//    };
//
//    - Can contain state, functions, anything!
//    - All children can access everything in value
//    - WHY object: Easy to add/remove properties
//
// 4. STATE LOCATION - Provider vs App.js
//
//    Before (App.js):
//    const App = () => {
//      const [transactions, setTransactions] = useState([]);
//      return <NavigationContainer>...</NavigationContainer>
//    }
//
//    After (Provider):
//    const TransactionProvider = ({ children }) => {
//      const [transactions, setTransactions] = useState([]);
//      return <Provider value={...}>{children}</Provider>
//    }
//
//    const App = () => {
//      return (
//        <TransactionProvider>
//          <NavigationContainer>...</NavigationContainer>
//        </TransactionProvider>
//      )
//    }
//
//    WHY: Separates concerns - Provider manages state, App manages structure
//
// 5. ACCESSING CONTEXT (Preview - next file)
//
//    In any component:
//    const { transactions, addTransaction } = useContext(TransactionContext);
//
//    - No props needed!
//    - Direct access to context value
//    - Can be used anywhere inside Provider
//
// 6. CONTEXT RE-RENDERS
//
//    When value changes, ALL components using useContext re-render
//
//    Example:
//    - addTransaction called
//    - transactions state updates
//    - value object changes
//    - All components using useContext(TransactionContext) re-render
//
//    This is fine for our app (few consumers)
//    For performance optimization, see useMemo in Phase 7
//
// ==============================================================================
