// ==============================================================================
// EXPENSE LIST SCREEN - Display All Transactions
// ==============================================================================
// LEARNING: This screen displays all transactions using FlatList
// PHASE 6: Now with filtering, sorting, and search functionality!

// Import React and useState
// LEARNING: Phase 6 - We need useState to track filter and sort state
import React, { useState, useMemo } from 'react';

// Import React Native components
// LEARNING: FlatList is for rendering long lists efficiently
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

// Import our reusable TransactionItem component
import TransactionItem from '../components/TransactionItem';

// Import FilterBar component
// LEARNING: Phase 6 - New component for filtering and sorting UI
import FilterBar from '../components/FilterBar';

// Import useTransactions custom hook
// LEARNING: This hook gives us direct access to transactions and operations from context
import useTransactions from '../hooks/useTransactions';

// Import filter and sort utilities
// LEARNING: Phase 6 - Pure functions for filtering and sorting data
import { filterAndSortTransactions } from '../utils/filters';

// ==============================================================================
// EXPENSE LIST SCREEN COMPONENT
// ==============================================================================
// LEARNING: Phase 5 - Now uses useTransactions() hook instead of props!
const ExpenseListScreen = ({ navigation }) => {
  // LEARNING: Use the custom hook to access transaction state and operations
  // No more props drilling! We get transactions and deleteTransaction directly from context
  const { transactions, deleteTransaction } = useTransactions();

  // ===========================================================================
  // PHASE 6: FILTER AND SORT STATE
  // ===========================================================================
  // LEARNING: Track filter criteria
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
  });

  // LEARNING: Track sort settings
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('newest');

  // ===========================================================================
  // PHASE 6: FILTERED AND SORTED TRANSACTIONS
  // ===========================================================================
  // LEARNING: useMemo computes filtered/sorted transactions only when dependencies change
  // WHY: Avoid re-filtering/sorting on every render (performance optimization)
  const filteredTransactions = useMemo(() => {
    return filterAndSortTransactions(transactions, filters, sortBy, sortOrder);
  }, [transactions, filters, sortBy, sortOrder]);
  // LEARNING: Dependencies array - only re-compute when these values change

  // ===========================================================================
  // HANDLERS
  // ===========================================================================

  // Handle filter changes from FilterBar
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle sort changes from FilterBar
  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  // ===========================================================================
  // RENDER FUNCTIONS
  // ===========================================================================

  // Render each transaction item
  // LEARNING: FlatList calls this function for each item in the data array
  const renderTransaction = ({ item }) => {
    // LEARNING: FlatList passes an object with 'item' property
    // item is one transaction from the transactions array
    return (
      <TransactionItem
        transaction={item}
        onDelete={deleteTransaction}
        // LEARNING: We pass deleteTransaction as onDelete prop
        // TransactionItem will call it when user confirms delete
      />
    );
  };

  // Render when list is empty
  // LEARNING: Good UX to show helpful message when no data
  const renderEmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📭</Text>
        <Text style={styles.emptyTitle}>No Transactions Yet</Text>
        <Text style={styles.emptyText}>
          Tap the button below to add your first transaction!
        </Text>
      </View>
    );
  };

  // ===========================================================================
  // RENDER
  // ===========================================================================
  return (
    <View style={styles.container}>
      {/* ==================================================================== */}
      {/* PHASE 6: FILTER BAR */}
      {/* ==================================================================== */}
      {/* LEARNING: FilterBar manages filter UI and calls our handlers */}
      <FilterBar
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
      />

      {/* ==================================================================== */}
      {/* FLATLIST - Efficient List Rendering */}
      {/* ==================================================================== */}
      {/* LEARNING: FlatList only renders visible items + a few off-screen */}
      {/* Much better than ScrollView + .map() for long lists */}
      {/* PHASE 6: Now using filteredTransactions instead of transactions */}
      <FlatList
        data={filteredTransactions}
        // LEARNING: data is the array to render

        renderItem={renderTransaction}
        // LEARNING: Function that renders each item
        // Called for each item in data array

        keyExtractor={(item) => item.id}
        // LEARNING: Function that returns unique key for each item
        // React uses this to track which items changed
        // WHY: item.id is unique, never changes, perfect for key

        ListEmptyComponent={renderEmptyList}
        // LEARNING: What to show when data array is empty
        // Better UX than showing blank screen!

        contentContainerStyle={styles.listContent}
        // LEARNING: Style for the scrollable content container
        // Use this instead of 'style' for padding/alignment

        ListHeaderComponent={
          filteredTransactions.length > 0 ? (
            <Text style={styles.header}>
              {filteredTransactions.length} Transaction{filteredTransactions.length !== 1 ? 's' : ''}
              {/* LEARNING: Phase 6 - Show filtered count */}
              {filteredTransactions.length !== transactions.length && (
                <Text style={styles.headerSubtext}> (of {transactions.length} total)</Text>
              )}
            </Text>
          ) : null
        }
        // LEARNING: Optional header shown at top of list
        // Phase 6: Shows filtered count with total if filtered
      />

      {/* ==================================================================== */}
      {/* ADD BUTTON - Floating Action Button */}
      {/* ==================================================================== */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <Text style={styles.addButtonText}>+ Add Transaction</Text>
      </TouchableOpacity>
    </View>
  );
};

// ==============================================================================
// STYLES
// ==============================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  listContent: {
    padding: 20,
    paddingBottom: 100,
    // LEARNING: Extra padding at bottom so last item isn't hidden by button
  },

  header: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 15,
  },

  headerSubtext: {
    fontSize: 12,
    fontWeight: '400',
    color: '#999',
  },

  // ===========================================================================
  // EMPTY STATE STYLES
  // ===========================================================================
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },

  // ===========================================================================
  // ADD BUTTON STYLES
  // ===========================================================================
  addButton: {
    position: 'absolute',
    // LEARNING: position absolute takes element out of normal flow
    bottom: 20,
    left: 20,
    right: 20,
    // LEARNING: left: 20, right: 20 makes it full width with margins
    backgroundColor: '#1DB954',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    // Shadow for floating effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default ExpenseListScreen;

// ==============================================================================
// PHASE 3 LEARNING NOTES
// ==============================================================================
//
// 1. FLATLIST - The Right Way to Render Lists
//
//    <FlatList
//      data={array}
//      renderItem={({ item }) => <Component data={item} />}
//      keyExtractor={(item) => item.id}
//    />
//
//    WHY FlatList over ScrollView + map():
//    - Only renders visible items (virtualization)
//    - Better performance for long lists
//    - Built-in pull-to-refresh
//    - Scroll performance optimization
//
//    When to use ScrollView: Short, fixed content
//    When to use FlatList: Dynamic lists, especially long ones
//
// 2. keyExtractor - Unique Keys for List Items
//
//    keyExtractor={(item) => item.id}
//    - Returns unique string for each item
//    - React uses this to track which items changed
//    - MUST be stable (same item = same key across renders)
//
//    ❌ DON'T: keyExtractor={(item, index) => index}
//    WHY: Index changes when list reorders, causes bugs
//
//    ✅ DO: keyExtractor={(item) => item.id}
//    WHY: ID is unique and stable
//
// 3. renderItem - Creating List Items
//
//    renderItem={({ item, index }) => <Component />}
//    - FlatList calls this for each visible item
//    - Receives object with 'item' (the data) and 'index' (position)
//    - Must return a React component
//
//    Pattern:
//    const renderItem = ({ item }) => <TransactionItem data={item} />
//
// 4. ListEmptyComponent - Better Empty States
//
//    ListEmptyComponent={<Text>No data</Text>}
//    OR
//    ListEmptyComponent={renderEmptyState}
//
//    WHY: Better UX than showing nothing
//    Guide user on what to do next!
//
// 5. POSITION ABSOLUTE - Floating Elements
//
//    style={{
//      position: 'absolute',
//      bottom: 20,
//      left: 20,
//      right: 20
//    }}
//
//    - Removes element from normal document flow
//    - Positioned relative to nearest positioned ancestor (or screen)
//    - Perfect for floating action buttons
//
//    WHY: Button "floats" above list, always visible while scrolling
//
// 6. DESTRUCTURING IN FUNCTION PARAMETERS
//
//    const renderItem = ({ item }) => { }
//    - Destructures 'item' from the object FlatList passes
//    - Same as: const renderItem = (obj) => { const item = obj.item; }
//
//    WHY: Cleaner, immediately see what you're using
//
// 7. PROPS FLOW IN PHASE 3
//
//    App.js (state)
//      └─> AppNavigator (passes props)
//          └─> ExpenseListScreen (receives transactions, deleteTransaction)
//              └─> TransactionItem (receives transaction, onDelete)
//                  └─> Calls onDelete(id) when user confirms
//                      └─> Bubbles up to App.js deleteTransaction
//                          └─> Updates state
//                              └─> React re-renders with new data
//
// ==============================================================================
