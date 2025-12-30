// ==============================================================================
// ADD EXPENSE SCREEN - Form to Add New Transactions
// ==============================================================================
// LEARNING: This screen contains a form for adding income/expense transactions
// In Phase 2, we're building the form with useState and controlled components!

// Import React and useState hook
// LEARNING: useState is a Hook - a special function that lets you add state to components
import React, { useState } from 'react';

// Import React Native components
// LEARNING: Added TextInput for text entry, ScrollView for scrolling, Alert for notifications
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';

// Import DateTimePicker for date selection
// LEARNING: Phase 6 - Now users can select the transaction date!
import DateTimePicker from '@react-native-community/datetimepicker';

// Import categories data
// LEARNING: Using curly braces because it's a named export (not default export)
import { DEFAULT_CATEGORIES } from '../constants/categories';

// Import useTransactions custom hook
// LEARNING: This hook gives us direct access to transaction operations from context
import useTransactions from '../hooks/useTransactions';

// ==============================================================================
// ADD EXPENSE SCREEN COMPONENT
// ==============================================================================
// LEARNING: Phase 5 - Now uses useTransactions() hook instead of props!
const AddExpenseScreen = ({ navigation }) => {
  // LEARNING: Use the custom hook to access transaction operations
  // No more props drilling! We get addTransaction directly from context
  const { addTransaction } = useTransactions();

  // LEARNING: Before (Phase 4):
  // const AddExpenseScreen = ({ navigation, addTransaction }) => {
  //   // Had to receive addTransaction via props
  // }
  //
  // After (Phase 5):
  // const AddExpenseScreen = ({ navigation }) => {
  //   const { addTransaction } = useTransactions();
  //   // Get addTransaction from context hook!
  // }

  // ===========================================================================
  // STATE MANAGEMENT - The Heart of React
  // ===========================================================================
  // LEARNING: useState returns an array with 2 items:
  // [currentValue, functionToUpdateValue]
  // We use destructuring to get both: const [value, setValue] = useState(initial)

  // Amount state - stores the transaction amount as a string
  // LEARNING: We store numbers as strings in TextInput to allow typing decimal points
  const [amount, setAmount] = useState('');

  // Description state - stores what the transaction is for
  const [description, setDescription] = useState('');

  // Category state - stores selected category (default: first category)
  // LEARNING: DEFAULT_CATEGORIES[0] gets the first item from the categories array
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0].id);

  // Transaction type state - 'expense' or 'income'
  // LEARNING: We default to 'expense' since most transactions are expenses
  const [type, setType] = useState('expense');

  // PHASE 6: Date picker state
  // LEARNING: Store the selected date (default to today)
  const [date, setDate] = useState(new Date());

  // LEARNING: Control when to show date picker (iOS shows picker inline, Android shows modal)
  const [showDatePicker, setShowDatePicker] = useState(false);

  // ===========================================================================
  // EVENT HANDLERS - Functions that respond to user actions
  // ===========================================================================

  // Handle date change
  // LEARNING: Called when user selects a date from the picker
  const onDateChange = (event, selectedDate) => {
    // LEARNING: On Android, user can press "Cancel" which passes undefined
    const currentDate = selectedDate || date;

    // LEARNING: On Android, hide picker after selection
    // On iOS, picker stays visible (inline)
    setShowDatePicker(Platform.OS === 'ios');

    setDate(currentDate);
  };

  // Handle form submission
  // LEARNING: This function runs when user presses "Add Transaction" button
  const handleSubmit = () => {
    // LEARNING: VALIDATION - Check if required fields are filled
    // WHY: Prevent saving incomplete data
    if (!amount || !description) {
      Alert.alert(
        'Missing Information',
        'Please enter both amount and description',
        [{ text: 'OK' }]
      );
      return; // Stop execution if validation fails
    }

    // LEARNING: VALIDATION - Check if amount is a valid number
    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert(
        'Invalid Amount',
        'Please enter a valid amount greater than 0',
        [{ text: 'OK' }]
      );
      return;
    }

    // LEARNING: Create transaction object
    // We don't include id - TransactionProvider adds that
    // PHASE 6: Now we include the user-selected date!
    const transaction = {
      type,
      amount,
      description,
      category,
      date: date.toISOString(), // Convert Date object to string
    };

    // LEARNING: Call the function passed from App.js
    // This updates the global transactions array
    addTransaction(transaction);

    // LEARNING: Show success feedback
    Alert.alert(
      'Success!',
      `${type === 'income' ? 'Income' : 'Expense'} added successfully`,
      [{ text: 'OK' }]
    );

    // LEARNING: Clear form for next entry
    setAmount('');
    setDescription('');
    setCategory(DEFAULT_CATEGORIES[0].id);
    setType('expense');
    setDate(new Date()); // Reset to today

    // LEARNING: Navigate back to Home screen
    // User can see their new transaction immediately!
    navigation.navigate('Home');
  };

  // ===========================================================================
  // RENDER - What appears on screen
  // ===========================================================================
  return (
    // LEARNING: ScrollView allows scrolling when keyboard appears (form might be tall)
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>

        {/* ================================================================== */}
        {/* TRANSACTION TYPE TOGGLE (Income/Expense) */}
        {/* ================================================================== */}
        <Text style={styles.label}>Transaction Type</Text>
        <View style={styles.typeContainer}>
          {/* Expense Button */}
          {/* LEARNING: We change style based on state using ternary operator */}
          {/* condition ? valueIfTrue : valueIfFalse */}
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'expense' && styles.typeButtonActive,
              // LEARNING: This syntax combines multiple styles
              // If type === 'expense', apply both base and active styles
            ]}
            onPress={() => setType('expense')}
            // LEARNING: Arrow function that calls setType with 'expense'
            // This updates the state, causing React to re-render
          >
            <Text
              style={[
                styles.typeButtonText,
                type === 'expense' && styles.typeButtonTextActive,
              ]}
            >
              💸 Expense
            </Text>
          </TouchableOpacity>

          {/* Income Button */}
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'income' && styles.typeButtonActive,
            ]}
            onPress={() => setType('income')}
          >
            <Text
              style={[
                styles.typeButtonText,
                type === 'income' && styles.typeButtonTextActive,
              ]}
            >
              💰 Income
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================================================================== */}
        {/* AMOUNT INPUT */}
        {/* ================================================================== */}
        <Text style={styles.label}>Amount</Text>
        {/* LEARNING: TextInput is a CONTROLLED COMPONENT */}
        {/* Its value is controlled by state (not the input itself) */}
        <TextInput
          style={styles.input}
          placeholder="0.00"
          placeholderTextColor="#999"
          // LEARNING: value={amount} - state controls what's displayed
          value={amount}
          // LEARNING: onChangeText - called every time user types
          // The new text is passed as parameter to setAmount
          onChangeText={setAmount}
          // LEARNING: keyboardType shows number keyboard on mobile
          keyboardType="decimal-pad"
          // LEARNING: returnKeyType changes the "return" key to "done"
          returnKeyType="done"
        />

        {/* ================================================================== */}
        {/* DESCRIPTION INPUT */}
        {/* ================================================================== */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          placeholder="What is this transaction for?"
          placeholderTextColor="#999"
          value={description}
          onChangeText={setDescription}
          // LEARNING: autoCapitalize controls automatic capitalization
          autoCapitalize="sentences"
          returnKeyType="done"
        />

        {/* ================================================================== */}
        {/* DATE PICKER - PHASE 6 */}
        {/* ================================================================== */}
        <Text style={styles.label}>Date</Text>
        {/* LEARNING: Show selected date in a touchable button */}
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateButtonText}>
            📅 {date.toLocaleDateString()}
          </Text>
          <Text style={styles.dateButtonHint}>Tap to change</Text>
        </TouchableOpacity>

        {/* LEARNING: Show date picker when user taps the date button */}
        {/* On iOS, picker is shown inline. On Android, it's a modal */}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            // LEARNING: mode can be "date", "time", or "datetime"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            // LEARNING: iOS has "inline" and "spinner", Android has "default" and "calendar"
            onChange={onDateChange}
            maximumDate={new Date()}
            // LEARNING: Can't select future dates (makes sense for expenses!)
          />
        )}

        {/* ================================================================== */}
        {/* CATEGORY PICKER */}
        {/* ================================================================== */}
        <Text style={styles.label}>Category</Text>
        {/* LEARNING: We'll create a simple category selector using buttons */}
        {/* In Phase 6, we might replace this with a proper Picker component */}
        <View style={styles.categoryContainer}>
          {/* LEARNING: .map() transforms array into JSX elements */}
          {/* For each category object, create a button */}
          {DEFAULT_CATEGORIES.map((cat) => (
            // LEARNING: Each element in a list needs a unique "key" prop
            // React uses keys to track which items changed/added/removed
            <TouchableOpacity
              key={cat.id}
              // LEARNING: key={cat.id} uses category id as unique identifier
              style={[
                styles.categoryButton,
                category === cat.id && styles.categoryButtonActive,
                // LEARNING: If this category is selected, add active style
              ]}
              onPress={() => setCategory(cat.id)}
            >
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text
                style={[
                  styles.categoryText,
                  category === cat.id && styles.categoryTextActive,
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ================================================================== */}
        {/* SUBMIT BUTTON */}
        {/* ================================================================== */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Add Transaction</Text>
        </TouchableOpacity>

        {/* ================================================================== */}
        {/* STATE DISPLAY (FOR LEARNING) */}
        {/* ================================================================== */}
        {/* LEARNING: This section shows current state - helpful for understanding */}
        {/* We'll remove this in Phase 3 */}
        <View style={styles.debugBox}>
          <Text style={styles.debugTitle}>📊 Current Form State (for learning):</Text>
          <Text style={styles.debugText}>Type: {type}</Text>
          <Text style={styles.debugText}>Amount: ${amount || '0.00'}</Text>
          {/* LEARNING: {amount || '0.00'} means "show amount OR '0.00' if empty" */}
          <Text style={styles.debugText}>Description: {description || '(empty)'}</Text>
          <Text style={styles.debugText}>Category: {category}</Text>
        </View>

        {/* LEARNING INFO */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>🎓 Phase 2 Concepts:</Text>
          <Text style={styles.infoText}>
            • useState creates state variables{'\n'}
            • Controlled components (value + onChangeText){'\n'}
            • State updates trigger re-renders{'\n'}
            • .map() creates elements from arrays{'\n'}
            • Conditional styling with ternary operators
          </Text>
        </View>

        {/* Extra space for better scrolling */}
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

  formContainer: {
    padding: 20,
  },

  // Label for form fields
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 20,
  },

  // ===========================================================================
  // TRANSACTION TYPE TOGGLE STYLES
  // ===========================================================================
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
    // LEARNING: gap adds space between flex children (modern flexbox)
  },

  typeButton: {
    flex: 1,
    // LEARNING: flex: 1 makes both buttons take equal space
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },

  typeButtonActive: {
    // LEARNING: This style is applied when button is selected
    backgroundColor: '#1DB954',
    borderColor: '#1DB954',
  },

  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },

  typeButtonTextActive: {
    // LEARNING: Active text style (white text on green background)
    color: '#fff',
  },

  // ===========================================================================
  // TEXT INPUT STYLES
  // ===========================================================================
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 16,
    fontSize: 16,
    color: '#333',
    // LEARNING: These shadow properties add depth to inputs
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  // ===========================================================================
  // DATE PICKER STYLES - PHASE 6
  // ===========================================================================
  dateButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  dateButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  dateButtonHint: {
    fontSize: 12,
    color: '#999',
  },

  // ===========================================================================
  // CATEGORY PICKER STYLES
  // ===========================================================================
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // LEARNING: flexWrap allows items to wrap to next line
    gap: 10,
  },

  categoryButton: {
    // LEARNING: We want 4 buttons per row, accounting for gaps
    // (100% - 3 gaps of 10px) / 4 buttons = roughly 22%
    width: '22%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  categoryButtonActive: {
    // LEARNING: Selected category gets green border
    borderColor: '#1DB954',
    backgroundColor: '#E8F5E9',
  },

  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },

  categoryText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },

  categoryTextActive: {
    color: '#1DB954',
    fontWeight: '600',
  },

  // ===========================================================================
  // SUBMIT BUTTON STYLES
  // ===========================================================================
  submitButton: {
    backgroundColor: '#1DB954',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    // Larger shadow for the main action button
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // ===========================================================================
  // DEBUG BOX STYLES (FOR LEARNING)
  // ===========================================================================
  debugBox: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },

  debugTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 10,
  },

  debugText: {
    fontSize: 13,
    color: '#E65100',
    marginBottom: 4,
  },

  // ===========================================================================
  // INFO BOX STYLES
  // ===========================================================================
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 13,
    color: '#1976D2',
    lineHeight: 20,
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default AddExpenseScreen;

// ==============================================================================
// PHASE 2 LEARNING NOTES
// ==============================================================================
//
// 1. useState HOOK - The Foundation of Interactive UIs
//
//    const [value, setValue] = useState(initialValue);
//    - value: Current state
//    - setValue: Function to update state
//    - initialValue: Starting value
//
//    Example:
//    const [amount, setAmount] = useState('');
//    setAmount('50.00');  // Updates amount to '50.00', triggers re-render
//
//    WHY: React needs to track changes to update the UI
//
// 2. CONTROLLED COMPONENTS - State Controls the Input
//
//    <TextInput
//      value={amount}           // State controls what's displayed
//      onChangeText={setAmount} // User typing updates state
//    />
//
//    Flow:
//    User types "5" → onChangeText called with "5" → setAmount("5") →
//    React re-renders → TextInput shows "5"
//
//    WHY: Single source of truth, easy to validate/transform input
//
// 3. EVENT HANDLERS - Responding to User Actions
//
//    onPress={() => setType('expense')}
//    - Arrow function runs when user presses button
//    - Calls setType with 'expense'
//    - State updates, component re-renders
//
//    WHY: React uses functions (not strings like HTML's "onclick")
//
// 4. CONDITIONAL STYLING - Dynamic Styles Based on State
//
//    style={[styles.button, isActive && styles.buttonActive]}
//    - If isActive is true, both styles apply
//    - If false, only base style applies
//    - && (short-circuit): false && anything = false, true && value = value
//
//    WHY: Change appearance based on state (selected, disabled, etc.)
//
// 5. ARRAY.MAP() - Transform Data into Components
//
//    {categories.map(cat => <Button key={cat.id} />)}
//    - For each category object, create a Button
//    - key prop required for list items (helps React track changes)
//    - Returns new array of JSX elements
//
//    WHY: Create UI from data, keep code DRY (Don't Repeat Yourself)
//
// 6. STATE UPDATES ARE ASYNCHRONOUS
//
//    setAmount('50');
//    console.log(amount);  // Still old value!
//
//    WHY: React batches updates for performance
//    Solution: Use useEffect to react to state changes (Phase 4)
//
// 7. RE-RENDERING - When Does React Update the Screen?
//
//    React re-renders when:
//    - State changes (useState setter called)
//    - Props change (parent passes new props)
//    - Parent re-renders
//
//    WHY: React keeps UI in sync with data
//
// ==============================================================================
