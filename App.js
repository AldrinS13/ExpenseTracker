// ==============================================================================
// APP.JS - Entry Point of the Application
// ==============================================================================
// LEARNING: In Phase 5, we simplify App.js by using Context Provider
// All state management logic is now in TransactionProvider!

// Import React
import React from 'react';

// Import NavigationContainer from React Navigation
import { NavigationContainer } from '@react-navigation/native';

// Import StatusBar from Expo
import { StatusBar } from 'expo-status-bar';

// Import our custom navigation structure
import AppNavigator from './src/navigation/AppNavigator';

// Import TransactionProvider
// LEARNING: Provider wraps app and makes state available to all children
import TransactionProvider from './src/context/TransactionProvider';

// ==============================================================================
// APP COMPONENT - Root Component
// ==============================================================================
// LEARNING: Much simpler now! No state management here
// State is managed by TransactionProvider
const App = () => {
  return (
    // LEARNING: TransactionProvider wraps everything
    // This makes transaction state available to all components inside
    <TransactionProvider>
      {/* LEARNING: Everything inside Provider can access transaction state */}
      {/* No need to pass props! */}
      <NavigationContainer>
        <StatusBar style="auto" />

        {/* LEARNING: AppNavigator no longer needs props! */}
        {/* Screens will use useTransactions() hook to access state */}
        <AppNavigator />
      </NavigationContainer>
    </TransactionProvider>
  );
};

// ==============================================================================
// EXPORT
// ==============================================================================
export default App;

// ==============================================================================
// PHASE 5 LEARNING NOTES
// ==============================================================================
//
// 1. BEFORE AND AFTER COMPARISON
//
//    BEFORE (Phase 4 - Props Drilling):
//    const App = () => {
//      const [transactions, setTransactions] = useState([]);
//      const [isLoading, setIsLoading] = useState(true);
//
//      const addTransaction = (t) => { ... };
//      const deleteTransaction = (id) => { ... };
//
//      useEffect(() => { ... }, []); // Load data
//      useEffect(() => { ... }, [transactions]); // Save data
//
//      if (isLoading) return <Loading />;
//
//      return (
//        <NavigationContainer>
//          <AppNavigator
//            transactions={transactions}
//            addTransaction={addTransaction}
//            deleteTransaction={deleteTransaction}
//          />
//        </NavigationContainer>
//      );
//    }
//
//    AFTER (Phase 5 - Context):
//    const App = () => {
//      return (
//        <TransactionProvider>  {/* All logic is here now! */}
//          <NavigationContainer>
//            <AppNavigator />  {/* No props needed! */}
//          </NavigationContainer>
//        </TransactionProvider>
//      );
//    }
//
// 2. WHY THIS IS BETTER
//
//    ✅ Cleaner App.js - focused on structure, not logic
//    ✅ No props drilling - AppNavigator doesn't pass through props
//    ✅ Easier to add new consumers - just use useTransactions()
//    ✅ State logic separated - TransactionProvider handles everything
//    ✅ Loading state handled in Provider - App.js doesn't need to know
//
// 3. COMPONENT TREE VISUALIZATION
//
//    <TransactionProvider> ← STATE LIVES HERE
//      ├─ <NavigationContainer>
//      │   └─ <AppNavigator>
//      │       ├─ <HomeScreen>
//      │       │   └─ useTransactions() ← ACCESS STATE DIRECTLY
//      │       ├─ <AddExpenseScreen>
//      │       │   └─ useTransactions() ← ACCESS STATE DIRECTLY
//      │       └─ <ExpenseListScreen>
//      │           └─ useTransactions() ← ACCESS STATE DIRECTLY
//
//    Notice: No props passed through NavigationContainer or AppNavigator!
//
// 4. PROVIDER PATTERN
//
//    <MyProvider>
//      <App />
//    </MyProvider>
//
//    - Provider wraps the entire app
//    - Makes data available to all nested components
//    - Components use useContext or custom hook to access data
//
//    Common providers in React apps:
//    - AuthProvider (user authentication)
//    - ThemeProvider (dark mode, colors)
//    - LanguageProvider (i18n, translations)
//    - TransactionProvider (our app state)
//
// 5. MULTIPLE PROVIDERS
//
//    You can nest multiple providers:
//
//    <AuthProvider>
//      <ThemeProvider>
//        <TransactionProvider>
//          <App />
//        </TransactionProvider>
//      </ThemeProvider>
//    </AuthProvider>
//
//    Each component can use any provider:
//    const { user } = useAuth();
//    const { theme } = useTheme();
//    const { transactions } = useTransactions();
//
// 6. WHEN PROVIDER RE-RENDERS
//
//    TransactionProvider re-renders when its state changes:
//    - transactions updated → Provider re-renders
//    - isLoading changed → Provider re-renders
//
//    But this doesn't re-render App.js!
//    Provider is a child of App, not parent
//
//    Only components using useTransactions() re-render
//
// 7. SEPARATION OF CONCERNS
//
//    App.js:               Structure of the app
//    TransactionProvider:  State management logic
//    AppNavigator:         Navigation structure
//    Screens:              UI and user interactions
//
//    WHY: Each file has one responsibility - easier to maintain
//
// ==============================================================================
