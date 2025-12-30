// ==============================================================================
// CATEGORY CHART - Visual Breakdown of Spending by Category
// ==============================================================================
// LEARNING: This component creates a simple bar chart using React Native components
// WHY: Visual data is easier to understand than numbers alone

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getSpendingByCategory } from '../utils/statistics';

// ==============================================================================
// CATEGORY CHART COMPONENT
// ==============================================================================
const CategoryChart = ({ transactions }) => {
  // Get category spending data
  const categoryData = getSpendingByCategory(transactions);

  // LEARNING: If no expense data, show empty state
  if (categoryData.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No expense data to display</Text>
      </View>
    );
  }

  // Find max value for scaling bars
  // LEARNING: All bars are relative to the highest spending category
  const maxValue = Math.max(...categoryData.map(cat => cat.total));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spending by Category</Text>

      {/* ==================================================================== */}
      {/* CHART BARS */}
      {/* ==================================================================== */}
      <View style={styles.chartContainer}>
        {categoryData.map((category, index) => {
          // LEARNING: Calculate bar width as percentage of max value
          const barWidth = (category.total / maxValue) * 100;

          // LEARNING: Get color based on index (cycle through colors)
          const barColor = getBarColor(index);

          return (
            <View key={category.id} style={styles.barContainer}>
              {/* Left: Category name and icon */}
              <View style={styles.labelContainer}>
                <Text style={styles.icon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </View>

              {/* Middle: Visual bar */}
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      width: `${barWidth}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>

              {/* Right: Amount and percentage */}
              <View style={styles.valueContainer}>
                <Text style={styles.amount}>${category.total.toFixed(2)}</Text>
                <Text style={styles.percentage}>{category.percentage.toFixed(0)}%</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* ==================================================================== */}
      {/* LEGEND */}
      {/* ==================================================================== */}
      <View style={styles.legend}>
        <Text style={styles.legendText}>
          {categoryData.length} categor{categoryData.length === 1 ? 'y' : 'ies'} •
          {' '}${categoryData.reduce((sum, cat) => sum + cat.total, 0).toFixed(2)} total
        </Text>
      </View>
    </View>
  );
};

// ==============================================================================
// HELPER FUNCTIONS
// ==============================================================================

// Get bar color based on index
// LEARNING: Cycle through a predefined color palette
const getBarColor = (index) => {
  const colors = [
    '#FF6384', // Pink
    '#36A2EB', // Blue
    '#FFCE56', // Yellow
    '#4BC0C0', // Teal
    '#9966FF', // Purple
    '#FF9F40', // Orange
    '#C9CBCF', // Gray
  ];

  // LEARNING: Modulo operator (%) wraps around when index exceeds array length
  return colors[index % colors.length];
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

  chartContainer: {
    gap: 12,
    // LEARNING: gap adds space between flex children
  },

  // Empty state
  emptyContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 14,
    color: '#999',
  },

  // Bar item
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
    gap: 4,
  },

  icon: {
    fontSize: 16,
  },

  categoryName: {
    fontSize: 13,
    color: '#666',
    flex: 1,
  },

  barWrapper: {
    flex: 1,
    height: 24,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    overflow: 'hidden',
    // LEARNING: overflow hidden ensures bar doesn't go outside rounded corners
  },

  bar: {
    height: '100%',
    borderRadius: 12,
    // LEARNING: Width is set dynamically as percentage
  },

  valueContainer: {
    width: 80,
    alignItems: 'flex-end',
  },

  amount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },

  percentage: {
    fontSize: 11,
    color: '#999',
  },

  legend: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },

  legendText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default CategoryChart;

// ==============================================================================
// PHASE 7 LEARNING NOTES
// ==============================================================================
//
// 1. CREATING CHARTS WITH BASIC COMPONENTS
//
//    Instead of using a chart library, we built a chart with:
//    - View components for structure
//    - Dynamic width for bars (percentage-based)
//    - Colors for visual distinction
//
//    WHY: Learn the fundamentals, full control over styling
//
// 2. DYNAMIC STYLING
//
//    style={[styles.bar, { width: `${barWidth}%`, backgroundColor: color }]}
//
//    - Static styles from StyleSheet
//    - Dynamic inline styles computed from data
//    - Combine both in an array
//
// 3. PERCENTAGE-BASED WIDTHS
//
//    const barWidth = (value / maxValue) * 100;
//
//    - Largest value gets 100% width (full bar)
//    - Other values are proportional
//    - Example: $50 with max $100 = 50% width
//
// 4. MATH.MAX() WITH SPREAD OPERATOR
//
//    const maxValue = Math.max(...array.map(item => item.value));
//
//    - array.map() gets all values: [10, 50, 30]
//    - ... spreads array: Math.max(10, 50, 30)
//    - Returns largest: 50
//
// 5. MODULO OPERATOR (%)
//
//    colors[index % colors.length]
//
//    - 0 % 7 = 0 → colors[0]
//    - 7 % 7 = 0 → colors[0] (wraps around!)
//    - 8 % 7 = 1 → colors[1]
//    - 15 % 7 = 1 → colors[1]
//
//    WHY: Cycle through colors when we have more categories than colors
//
// 6. OVERFLOW: HIDDEN
//
//    overflow: 'hidden'
//
//    - Clips content that goes outside boundaries
//    - Important for rounded corners
//    - WHY: Bar stays inside rounded container
//
// 7. REDUCE() FOR SUM
//
//    array.reduce((sum, item) => sum + item.value, 0)
//
//    - Start with 0
//    - Add each item's value to sum
//    - Return final sum
//
//    WHY: Calculate total spending across categories
//
// 8. TEMPLATE LITERALS FOR DYNAMIC TEXT
//
//    `${count} categor${count === 1 ? 'y' : 'ies'}`
//
//    - Embed variables: ${count}
//    - Conditional text: count === 1 ? 'y' : 'ies'
//    - Result: "1 category" or "3 categories"
//
// 9. DATA VISUALIZATION PRINCIPLES
//
//    - Use color for distinction (different categories)
//    - Use length/width for magnitude (spending amount)
//    - Provide labels (category names)
//    - Show values (exact amounts and percentages)
//    - Add context (total, count)
//
//    WHY: Make data easy to understand at a glance
//
// ==============================================================================
