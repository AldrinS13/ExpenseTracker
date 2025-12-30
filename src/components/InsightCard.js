// ==============================================================================
// INSIGHT CARD - Display Key Statistics and Insights
// ==============================================================================
// LEARNING: This component shows interesting facts about spending patterns
// WHY: Help users understand their financial behavior

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStatistics, getTopCategories, getDailyAverage } from '../utils/statistics';

// ==============================================================================
// INSIGHT CARD COMPONENT
// ==============================================================================
const InsightCard = ({ transactions }) => {
  // LEARNING: Early return if no data
  if (transactions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>💡 Insights</Text>
        <Text style={styles.emptyText}>Add transactions to see insights!</Text>
      </View>
    );
  }

  // Get statistics
  const stats = getStatistics(transactions);
  const topCategories = getTopCategories(transactions, 1);
  const dailyAvg = getDailyAverage(transactions, 30);

  // Calculate savings rate (if income exists)
  const savingsRate = stats.thisMonth.income > 0
    ? ((stats.thisMonth.income - stats.thisMonth.expenses) / stats.thisMonth.income) * 100
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💡 Insights</Text>

      <View style={styles.insightsContainer}>
        {/* ==================================================================== */}
        {/* THIS MONTH SUMMARY */}
        {/* ==================================================================== */}
        {stats.thisMonth.count > 0 && (
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>📅</Text>
            <View style={styles.insightContent}>
              <Text style={styles.insightText}>
                <Text style={styles.insightBold}>{stats.thisMonth.count}</Text> transactions this month
              </Text>
              <Text style={styles.insightSubtext}>
                ${stats.thisMonth.expenses.toFixed(2)} spent
              </Text>
            </View>
          </View>
        )}

        {/* ==================================================================== */}
        {/* TOP SPENDING CATEGORY */}
        {/* ==================================================================== */}
        {topCategories.length > 0 && (
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>{topCategories[0].icon}</Text>
            <View style={styles.insightContent}>
              <Text style={styles.insightText}>
                <Text style={styles.insightBold}>{topCategories[0].name}</Text> is your top category
              </Text>
              <Text style={styles.insightSubtext}>
                ${topCategories[0].total.toFixed(2)} ({topCategories[0].percentage.toFixed(0)}% of expenses)
              </Text>
            </View>
          </View>
        )}

        {/* ==================================================================== */}
        {/* DAILY AVERAGE */}
        {/* ==================================================================== */}
        {stats.overall.expenseCount > 0 && (
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>📊</Text>
            <View style={styles.insightContent}>
              <Text style={styles.insightText}>
                Average <Text style={styles.insightBold}>${dailyAvg.toFixed(2)}/day</Text>
              </Text>
              <Text style={styles.insightSubtext}>
                Based on last 30 days
              </Text>
            </View>
          </View>
        )}

        {/* ==================================================================== */}
        {/* SAVINGS RATE (if income exists) */}
        {/* ==================================================================== */}
        {stats.thisMonth.income > 0 && (
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>
              {savingsRate >= 20 ? '🎯' : savingsRate >= 10 ? '💰' : '⚠️'}
            </Text>
            <View style={styles.insightContent}>
              <Text style={styles.insightText}>
                <Text style={styles.insightBold}>{savingsRate.toFixed(0)}%</Text> savings rate
              </Text>
              <Text style={[
                styles.insightSubtext,
                savingsRate >= 20 ? styles.goodRate : savingsRate >= 10 ? styles.okRate : styles.lowRate
              ]}>
                {savingsRate >= 20 ? 'Great job!' : savingsRate >= 10 ? 'Keep it up!' : 'Try to save more'}
              </Text>
            </View>
          </View>
        )}

        {/* ==================================================================== */}
        {/* AVERAGE TRANSACTION SIZE */}
        {/* ==================================================================== */}
        {stats.averages.avgExpense > 0 && (
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>💳</Text>
            <View style={styles.insightContent}>
              <Text style={styles.insightText}>
                Average expense: <Text style={styles.insightBold}>${stats.averages.avgExpense.toFixed(2)}</Text>
              </Text>
              <Text style={styles.insightSubtext}>
                {stats.overall.expenseCount} total expenses
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

// ==============================================================================
// STYLES
// ==============================================================================
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },

  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
  },

  insightsContainer: {
    gap: 12,
  },

  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    gap: 12,
  },

  insightIcon: {
    fontSize: 24,
  },

  insightContent: {
    flex: 1,
  },

  insightText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },

  insightBold: {
    fontWeight: '600',
    color: '#1DB954',
  },

  insightSubtext: {
    fontSize: 12,
    color: '#666',
  },

  goodRate: {
    color: '#4CAF50',
  },

  okRate: {
    color: '#FF9800',
  },

  lowRate: {
    color: '#F44336',
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default InsightCard;

// ==============================================================================
// PHASE 7 LEARNING NOTES
// ==============================================================================
//
// 1. CONDITIONAL RENDERING WITH EARLY RETURN
//
//    if (transactions.length === 0) {
//      return <EmptyState />;
//    }
//    return <NormalView />;
//
//    - Check condition first
//    - Return early if condition met
//    - Continue with normal flow
//
//    WHY: Cleaner than nested ternaries
//
// 2. NESTED CONDITIONAL TEXT
//
//    {savingsRate >= 20 ? '🎯' : savingsRate >= 10 ? '💰' : '⚠️'}
//
//    - Multiple conditions
//    - Different outputs for each range
//    - Read like: if >= 20, else if >= 10, else default
//
// 3. DYNAMIC STYLING WITH DATA
//
//    style={[
//      styles.text,
//      savingsRate >= 20 ? styles.good : styles.bad
//    ]}
//
//    - Base style always applied
//    - Conditional style based on data
//    - Visual feedback for different values
//
// 4. FORMATTING NUMBERS FOR DISPLAY
//
//    number.toFixed(2)  // Always 2 decimals: 5.5 → "5.50"
//    number.toFixed(0)  // No decimals: 5.5 → "6"
//
//    WHY: Consistent formatting, better readability
//
// 5. PERCENTAGE CALCULATIONS
//
//    const savingsRate = ((income - expenses) / income) * 100;
//
//    - Savings amount / Total income * 100
//    - Example: ($300 saved / $1000 income) * 100 = 30%
//
// 6. CONDITIONAL RENDERING OF LIST ITEMS
//
//    {condition && <Component />}
//
//    - Only renders if condition is true
//    - Good for optional sections
//    - Example: Only show savings rate if income exists
//
// 7. STYLED TEXT WITHIN TEXT
//
//    <Text style={styles.normal}>
//      Hello <Text style={styles.bold}>World</Text>!
//    </Text>
//
//    - Nested Text components
//    - Different styles for parts of same line
//    - WHY: Highlight important values
//
// ==============================================================================
