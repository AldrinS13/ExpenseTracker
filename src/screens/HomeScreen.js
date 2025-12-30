// ==============================================================================
// HOME SCREEN - Main Dashboard
// ==============================================================================
// LEARNING: This is the first screen users see when they open the app
// PHASE 7: Now with charts, insights, and performance optimizations!

// Import React and hooks
// LEARNING: Phase 7 - useMemo for performance optimization
import React, { useMemo } from 'react';

// Import React Native components
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Import our reusable components
import SummaryCard from '../components/SummaryCard';
import CategoryChart from '../components/CategoryChart';
import InsightCard from '../components/InsightCard';

// Import calculation utilities
// LEARNING: These are helper functions for calculating totals
import { getIncomeTotal, getExpenseTotal, getBalance } from '../utils/calculations';

// Import useTransactions custom hook
// LEARNING: This hook gives us direct access to transaction state
import useTransactions from '../hooks/useTransactions';

// ==============================================================================
// HOME SCREEN COMPONENT
// ==============================================================================
// LEARNING: Phase 5 - Now uses useTransactions() instead of props!
const HomeScreen = ({ navigation }) => {
  // LEARNING: Use the custom hook to access transaction state
  // No more props drilling! We get transactions directly from context
  const { transactions, isLoading } = useTransactions();

  // LEARNING: Before (Phase 4):
  // const HomeScreen = ({ navigation, transactions }) => {
  //   // Had to receive transactions via props
  // }
  //
  // After (Phase 5):
  // const HomeScreen = ({ navigation }) => {
  //   const { transactions, isLoading } = useTransactions();
  //   // Get transactions from context hook!
  // }
  // ===========================================================================
  // PHASE 7: CALCULATIONS WITH PERFORMANCE OPTIMIZATION
  // ===========================================================================
  // LEARNING: useMemo caches calculated values and only recalculates when dependencies change
  // WHY: Avoid expensive calculations on every render
  const totalIncome = useMemo(() => getIncomeTotal(transactions), [transactions]);
  const totalExpense = useMemo(() => getExpenseTotal(transactions), [transactions]);
  const balance = useMemo(() => getBalance(transactions), [transactions]);

  // LEARNING: Before (Phase 6):
  // const totalIncome = getIncomeTotal(transactions);
  // Recalculated on EVERY render (even unrelated state changes)
  //
  // After (Phase 7):
  // const totalIncome = useMemo(() => getIncomeTotal(transactions), [transactions]);
  // Only recalculated when transactions actually change!

  return (
    // LEARNING: ScrollView allows scrolling if content is too tall
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        {/* ================================================================== */}
        {/* WELCOME SECTION */}
        {/* ================================================================== */}
        <Text style={styles.welcomeText}>Dashboard</Text>
        <Text style={styles.subtitleText}>
          {transactions.length} total transaction{transactions.length !== 1 ? 's' : ''}
          {/* LEARNING: Conditional plural - 1 transaction vs 2 transactions */}
        </Text>

        {/* ================================================================== */}
        {/* BALANCE CARD - Income Minus Expenses */}
        {/* ================================================================== */}
        {/* LEARNING: Show balance with different color based on positive/negative */}
        <SummaryCard
          title="Current Balance"
          amount={balance}
          icon={balance >= 0 ? '💰' : '⚠️'}
          // LEARNING: Green if positive, red if negative
          color={balance >= 0 ? '#1DB954' : '#F44336'}
        />

        {/* ================================================================== */}
        {/* INCOME & EXPENSE SUMMARY */}
        {/* ================================================================== */}
        <View style={styles.summaryRow}>
          {/* Income Card */}
          <View style={styles.summaryCardWrapper}>
            <SummaryCard
              title="Total Income"
              amount={totalIncome}
              icon="📈"
              color="#4CAF50"
            />
          </View>

          {/* Expense Card */}
          <View style={styles.summaryCardWrapper}>
            <SummaryCard
              title="Total Expenses"
              amount={totalExpense}
              icon="📉"
              color="#F44336"
            />
          </View>
        </View>

        {/* ================================================================== */}
        {/* QUICK ACTION BUTTONS */}
        {/* ================================================================== */}
        <View style={styles.buttonContainer}>
          {/* Add Transaction Button */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('AddExpense')}
          >
            <Text style={styles.primaryButtonText}>➕ Add Transaction</Text>
          </TouchableOpacity>

          {/* View All Button */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('ExpenseList')}
          >
            <Text style={styles.secondaryButtonText}>📋 View All</Text>
          </TouchableOpacity>
        </View>

        {/* ================================================================== */}
        {/* PHASE 7: INSIGHTS CARD */}
        {/* ================================================================== */}
        {/* LEARNING: Show intelligent insights about spending patterns */}
        <InsightCard transactions={transactions} />

        {/* ================================================================== */}
        {/* PHASE 7: CATEGORY CHART */}
        {/* ================================================================== */}
        {/* LEARNING: Visual breakdown of spending by category */}
        <CategoryChart transactions={transactions} />

        {/* Extra space at bottom */}
        <View style={{ height: 30 }} />
      </View>
    </ScrollView>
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

  content: {
    padding: 20,
  },

  // Welcome section
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 4,
  },

  subtitleText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
  },

  // Summary row - two cards side by side
  summaryRow: {
    flexDirection: 'row',
    // LEARNING: Row layout puts children side by side
    gap: 15,
    // LEARNING: gap adds space between children
    marginBottom: 20,
  },

  summaryCardWrapper: {
    flex: 1,
    // LEARNING: flex: 1 makes both cards take equal space
  },

  // Button container
  buttonContainer: {
    gap: 12,
    marginTop: 10,
  },

  // Primary button (Add Transaction)
  primaryButton: {
    backgroundColor: '#1DB954',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Secondary button (View All)
  secondaryButton: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1DB954',
  },

  secondaryButtonText: {
    color: '#1DB954',
    fontSize: 16,
    fontWeight: '600',
  },

  // Info box
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 20,
    borderRadius: 12,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },

  infoText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 22,
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default HomeScreen;

// ==============================================================================
// PHASE 3 LEARNING NOTES
// ==============================================================================
//
// 1. CALCULATING FROM STATE
//
//    const total = getIncomeTotal(transactions);
//    - This calculation runs every time component re-renders
//    - If transactions change → component re-renders → new total calculated
//    - This is fine for small calculations
//    - Later (Phase 7) we'll use useMemo for expensive calculations
//
// 2. CONDITIONAL RENDERING
//
//    icon={balance >= 0 ? '💰' : '⚠️'}
//    - Ternary operator for conditional values
//    - condition ? valueIfTrue : valueIfFalse
//    - WHY: Show different icon/color based on data
//
// 3. COMPONENT REUSABILITY
//
//    We use <SummaryCard> 3 times with different props:
//    - Balance card (green or red based on value)
//    - Income card (green)
//    - Expense card (red)
//
//    Same component, different content!
//    WHY: Write once, use many times (DRY principle)
//
// 4. FLEX LAYOUT FOR EQUAL WIDTH CARDS
//
//    <View style={{ flexDirection: 'row', gap: 15 }}>
//      <View style={{ flex: 1 }}>
//        <Card />
//      </View>
//      <View style={{ flex: 1 }}>
//        <Card />
//      </View>
//    </View>
//
//    - flexDirection: 'row' → side by side
//    - flex: 1 on both children → equal width
//    - gap: 15 → space between
//
// 5. PROPS FLOW VISUALIZATION
//
//    App.js
//    └─ transactions: [...]
//       └─> AppNavigator
//           └─> HomeScreen receives transactions
//               └─> Calls getIncomeTotal(transactions)
//                   └─> Returns calculated value
//                       └─> Displays in SummaryCard
//
// 6. SEPARATION OF CONCERNS
//
//    - HomeScreen: UI and display logic
//    - calculations.js: Math and data processing
//    - SummaryCard: Reusable presentation component
//
//    WHY: Each file has one job, easier to maintain/test
//
// ==============================================================================
