// ==============================================================================
// SUMMARY CARD - Reusable Component for Displaying Summary Stats
// ==============================================================================
// LEARNING: Another reusable component - displays a stat card with icon and value
// Can be used for total income, total expense, balance, etc.
// PHASE 7: Now optimized with React.memo!

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// ==============================================================================
// SUMMARY CARD COMPONENT
// ==============================================================================
// LEARNING: This component is very flexible - it just displays what you give it
// title, amount, icon, and color are customizable via props
// PHASE 7: Wrapped with React.memo for performance
const SummaryCard = React.memo(({ title, amount, icon, color = '#1DB954' }) => {
  // LEARNING: React.memo prevents re-renders when props haven't changed
  // Default parameter: color = '#1DB954'
  // If parent doesn't provide color prop, use green as default

  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      {/* LEARNING: Inline style { backgroundColor: color } for dynamic color */}
      {/* This combines StyleSheet styles with dynamic inline styles */}

      {/* Icon */}
      <Text style={styles.icon}>{icon}</Text>

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Amount */}
      <Text style={styles.amount}>
        ${Number(amount).toFixed(2)}
        {/* LEARNING: Number() converts string to number, toFixed(2) formats to 2 decimals */}
      </Text>
    </View>
  );
});

// LEARNING: Add display name for better debugging with React DevTools
SummaryCard.displayName = 'SummaryCard';

// ==============================================================================
// STYLES
// ==============================================================================
const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  icon: {
    fontSize: 32,
    marginBottom: 8,
  },

  title: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
    opacity: 0.9,
    // LEARNING: opacity makes text slightly transparent for subtle look
  },

  amount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default SummaryCard;

// ==============================================================================
// PHASE 3 LEARNING NOTES
// ==============================================================================
//
// 1. DEFAULT PARAMETERS
//
//    const MyComponent = ({ name, age = 18 }) => { }
//    - If parent provides age: use that value
//    - If parent doesn't provide age: use 18
//
//    Example usage:
//    <SummaryCard color="#4CAF50" />  // Uses green
//    <SummaryCard />  // Uses default #1DB954
//
// 2. INLINE STYLES FOR DYNAMIC VALUES
//
//    style={[styles.container, { backgroundColor: color }]}
//    - First: Apply all styles from StyleSheet
//    - Then: Apply inline style with dynamic value
//    - Later styles override earlier ones
//
//    WHY: Some values come from props/state, can't be in StyleSheet
//
// 3. COMPONENT COMPOSITION
//
//    This card is "composable" - parent controls what it shows:
//    <SummaryCard title="Income" amount={500} icon="💰" color="#4CAF50" />
//    <SummaryCard title="Expense" amount={300} icon="💸" color="#F44336" />
//
//    Same component, different content!
//
// ==============================================================================
