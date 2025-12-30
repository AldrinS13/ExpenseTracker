// ==============================================================================
// APP NAVIGATOR - Navigation Structure for the App
// ==============================================================================
// LEARNING: In Phase 5, this is MUCH simpler!
// No more props drilling - screens access context directly

// Import React
import React from 'react';

// Import the navigation library components
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import our screen components
import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import ExpenseListScreen from '../screens/ExpenseListScreen';

// ==============================================================================
// CREATE STACK NAVIGATOR
// ==============================================================================
const Stack = createNativeStackNavigator();

// ==============================================================================
// APP NAVIGATOR COMPONENT
// ==============================================================================
// LEARNING: No more props! Much cleaner!
// Screens will use useTransactions() hook to access state
const AppNavigator = () => {
  // LEARNING: Before (Phase 4):
  // const AppNavigator = ({ transactions, addTransaction, deleteTransaction }) => {
  //   // Had to receive props just to pass them down
  // }
  //
  // After (Phase 5):
  // const AppNavigator = () => {
  //   // No props needed!
  // }

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1DB954',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* ==================================================================== */}
      {/* SCREEN DEFINITIONS - Back to simple component prop! */}
      {/* ==================================================================== */}
      {/* LEARNING: No more render functions passing props */}
      {/* Just pass component directly - it will use useTransactions() */}

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        // LEARNING: Before we had:
        // {(props) => <HomeScreen {...props} transactions={transactions} />}
        // Now just: component={HomeScreen}
        // HomeScreen will call useTransactions() internally
        options={{
          title: 'Expense Tracker',
        }}
      />

      <Stack.Screen
        name="AddExpense"
        component={AddExpenseScreen}
        // LEARNING: AddExpenseScreen will call useTransactions() to get addTransaction function
        options={{
          title: 'Add Transaction',
        }}
      />

      <Stack.Screen
        name="ExpenseList"
        component={ExpenseListScreen}
        // LEARNING: ExpenseListScreen will call useTransactions() to get transactions and deleteTransaction
        options={{
          title: 'All Transactions',
        }}
      />
    </Stack.Navigator>
  );
};

// ==============================================================================
// EXPORT
// ==============================================================================
export default AppNavigator;

// ==============================================================================
// PHASE 5 LEARNING NOTES
// ==============================================================================
//
// 1. BEFORE AND AFTER COMPARISON
//
//    BEFORE (Phase 4 - Props Drilling):
//    const AppNavigator = ({ transactions, addTransaction, deleteTransaction }) => {
//      return (
//        <Stack.Navigator>
//          <Stack.Screen name="Home">
//            {(props) => (
//              <HomeScreen {...props} transactions={transactions} />
//            )}
//          </Stack.Screen>
//
//          <Stack.Screen name="AddExpense">
//            {(props) => (
//              <AddExpenseScreen {...props} addTransaction={addTransaction} />
//            )}
//          </Stack.Screen>
//
//          <Stack.Screen name="ExpenseList">
//            {(props) => (
//              <ExpenseListScreen
//                {...props}
//                transactions={transactions}
//                deleteTransaction={deleteTransaction}
//              />
//            )}
//          </Stack.Screen>
//        </Stack.Navigator>
//      );
//    }
//
//    AFTER (Phase 5 - Context):
//    const AppNavigator = () => {
//      return (
//        <Stack.Navigator>
//          <Stack.Screen name="Home" component={HomeScreen} />
//          <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
//          <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
//        </Stack.Navigator>
//      );
//    }
//
// 2. WHY THIS IS BETTER
//
//    ✅ Less code - no render functions
//    ✅ No props - AppNavigator doesn't need to know about transactions
//    ✅ Easier to add screens - just add Stack.Screen
//    ✅ Cleaner code - back to standard Stack.Screen usage
//
// 3. PROPS DRILLING PROBLEM (Solved!)
//
//    Before:
//    App.js has state
//      ↓ pass as props
//    AppNavigator receives props (doesn't use them)
//      ↓ pass as props
//    Screen receives props (uses them)
//
//    Problem: AppNavigator is a "middleman" - receives props just to pass them down
//
//    After:
//    TransactionProvider has state
//      ↓ Context Provider
//    AppNavigator (doesn't care about state)
//      ↓ React Navigation
//    Screen uses useTransactions() (direct access!)
//
//    Solution: No middleman! Screens access state directly
//
// 4. COMPONENT vs RENDER FUNCTION
//
//    With props drilling (Phase 4):
//    <Stack.Screen name="Home">
//      {(props) => <HomeScreen {...props} transactions={transactions} />}
//    </Stack.Screen>
//
//    - Render function: (props) => <Component />
//    - Needed to pass custom props
//    - More complex
//
//    With Context (Phase 5):
//    <Stack.Screen name="Home" component={HomeScreen} />
//
//    - Component prop: Just pass the component
//    - React Navigation handles navigation props automatically
//    - Simpler, cleaner
//
// 5. WHAT SCREENS STILL RECEIVE
//
//    Even without manual props, screens still get:
//    - navigation: For navigation.navigate(), navigation.goBack(), etc.
//    - route: For route.params (passing data between screens)
//
//    These are provided by React Navigation automatically
//
//    Example:
//    const HomeScreen = ({ navigation, route }) => {
//      const { transactions } = useTransactions(); // From context
//      // navigation and route from React Navigation
//      // transactions from Context
//    }
//
// 6. WHEN TO USE PROPS vs CONTEXT
//
//    Use Props when:
//    - Parent-child relationship (direct)
//    - Data only used by one or two components
//    - Simple, explicit data flow
//
//    Use Context when:
//    - Data needed by many components
//    - Components at different nesting levels
//    - Avoiding props drilling through 3+ levels
//
// ==============================================================================
