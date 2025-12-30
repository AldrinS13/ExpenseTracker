// ==============================================================================
// TRANSACTION ITEM - Reusable Component for Transaction List
// ==============================================================================
// LEARNING: This is a REUSABLE component - it can be used anywhere in the app
// It receives data via props and displays it
// WHY reusable: Write once, use many times (DRY principle)

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

// Import categories to get emoji icons
import { DEFAULT_CATEGORIES } from '../constants/categories';

// ==============================================================================
// TRANSACTION ITEM COMPONENT
// ==============================================================================
// LEARNING: This component doesn't manage its own state
// It receives data through props and calls callbacks for actions
// This is called a "presentational component" or "dumb component"
const TransactionItem = ({ transaction, onDelete }) => {
  // LEARNING: Destructure props to get transaction object and onDelete callback
  // transaction: { id, type, amount, description, category, date }
  // onDelete: function to call when delete button is pressed

  // ===========================================================================
  // HELPER FUNCTIONS
  // ===========================================================================

  // Find category object from category id
  // LEARNING: .find() returns the first item that matches the condition
  const categoryData = DEFAULT_CATEGORIES.find(cat => cat.id === transaction.category);
  // If category not found, use default
  const categoryIcon = categoryData ? categoryData.icon : '📌';
  const categoryName = categoryData ? categoryData.name : transaction.category;

  // Handle delete with confirmation
  // LEARNING: Always confirm destructive actions!
  const handleDelete = () => {
    Alert.alert(
      'Delete Transaction',
      'Are you sure you want to delete this transaction?',
      [
        {
          text: 'Cancel',
          style: 'cancel', // iOS shows this button differently
        },
        {
          text: 'Delete',
          style: 'destructive', // iOS shows this in red
          onPress: () => onDelete(transaction.id),
          // LEARNING: onDelete is a callback prop from parent
          // We call it with the transaction id to delete
        },
      ]
    );
  };

  // Format date for display
  // LEARNING: JavaScript Date object methods
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    // Simple format: "Jan 15"
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // ===========================================================================
  // RENDER
  // ===========================================================================
  return (
    <View style={styles.container}>
      {/* ==================================================================== */}
      {/* LEFT SIDE - Category, Description, Date */}
      {/* ==================================================================== */}
      <View style={styles.leftSide}>
        {/* Category Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{categoryIcon}</Text>
        </View>

        {/* Transaction Info */}
        <View style={styles.info}>
          <Text style={styles.description}>{transaction.description}</Text>
          <View style={styles.metadata}>
            <Text style={styles.category}>{categoryName}</Text>
            <Text style={styles.date}> • {formatDate(transaction.date)}</Text>
            {/* LEARNING: • is a bullet point character for separation */}
          </View>
        </View>
      </View>

      {/* ==================================================================== */}
      {/* RIGHT SIDE - Amount and Delete Button */}
      {/* ==================================================================== */}
      <View style={styles.rightSide}>
        {/* Amount - different color for income vs expense */}
        {/* LEARNING: Conditional styling based on transaction type */}
        <Text
          style={[
            styles.amount,
            transaction.type === 'income' ? styles.incomeAmount : styles.expenseAmount,
          ]}
        >
          {/* LEARNING: Show + for income, - for expense */}
          {transaction.type === 'income' ? '+' : '-'}${Number(transaction.amount).toFixed(2)}
          {/* LEARNING: toFixed(2) ensures 2 decimal places: 50 → 50.00 */}
        </Text>

        {/* Delete Button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          // LEARNING: hitSlop makes button easier to press (expands touch area)
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.deleteButtonText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ==============================================================================
// STYLES
// ==============================================================================
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // LEARNING: flexDirection 'row' makes children go left-to-right
    justifyContent: 'space-between',
    // LEARNING: space-between pushes children to opposite edges
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  // ===========================================================================
  // LEFT SIDE STYLES
  // ===========================================================================
  leftSide: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Takes up remaining space
    // LEARNING: flex: 1 means "take as much space as possible"
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24, // Half of width/height makes it circular
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1, // Takes remaining space after icon
  },

  description: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },

  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  category: {
    fontSize: 13,
    color: '#666',
  },

  date: {
    fontSize: 13,
    color: '#999',
  },

  // ===========================================================================
  // RIGHT SIDE STYLES
  // ===========================================================================
  rightSide: {
    alignItems: 'flex-end',
    // LEARNING: flex-end aligns items to the right
  },

  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  incomeAmount: {
    color: '#4CAF50', // Green for income
  },

  expenseAmount: {
    color: '#F44336', // Red for expense
  },

  deleteButton: {
    padding: 4,
  },

  deleteButtonText: {
    fontSize: 18,
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default TransactionItem;

// ==============================================================================
// PHASE 3 LEARNING NOTES
// ==============================================================================
//
// 1. REUSABLE COMPONENTS - The React Way
//
//    This component:
//    - Receives data via props (transaction object)
//    - Receives callbacks via props (onDelete function)
//    - Doesn't manage its own state
//    - Can be used anywhere in the app
//
//    WHY: DRY principle - Don't Repeat Yourself
//    Instead of copying this code 10 times, we write it once and reuse it!
//
// 2. PROPS vs STATE
//
//    Props (this component):
//    - Data passed FROM parent TO child
//    - Read-only (child can't modify)
//    - Example: transaction={item} from FlatList
//
//    State (Phase 2):
//    - Data managed BY the component itself
//    - Can be changed with setState
//    - Example: const [amount, setAmount] = useState('')
//
// 3. CALLBACK PROPS - Communicating Upward
//
//    onDelete={handleDelete}
//    - Parent passes function to child
//    - Child calls it when something happens (button press)
//    - This lets child "talk back" to parent
//
//    Flow:
//    Parent: "Here's a function to call when user wants to delete"
//    Child: "User pressed delete! Calling your function with ID 123"
//    Parent: "Got it! Removing transaction 123 from state"
//
// 4. ARRAY.find() - Finding Items
//
//    const item = array.find(element => element.id === 'food')
//    - Searches array for first item matching condition
//    - Returns the item if found, undefined if not
//    - Similar to filter but returns single item (not array)
//
//    WHY: Get category object from category id to show icon
//
// 5. NUMBER.toFixed() - Formatting Numbers
//
//    Number(50).toFixed(2)  // "50.00"
//    Number(45.9).toFixed(2)  // "45.90"
//    - Ensures consistent decimal places
//    - Returns string (not number)
//
//    WHY: Money should always show cents (.00)
//
// 6. CONDITIONAL STYLING PATTERN
//
//    style={[styles.base, condition ? styles.option1 : styles.option2]}
//    - Ternary operator for two options
//    - Use && for single optional style
//
// 7. hitSlop - Better Touch Targets
//
//    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//    - Expands touchable area without changing visual size
//    - WHY: Small buttons are hard to tap on mobile
//    - Makes UX better without affecting design
//
// ==============================================================================
