// ==============================================================================
// STORAGE UTILITIES - AsyncStorage Wrapper Functions
// ==============================================================================
// LEARNING: This file wraps AsyncStorage operations with error handling
// WHY separate file: Reusable, easier to test, centralizes storage logic

// Import AsyncStorage
// LEARNING: AsyncStorage is like localStorage on web, but asynchronous
import AsyncStorage from '@react-native-async-storage/async-storage';

// ==============================================================================
// STORAGE KEYS - Constants for storage keys
// ==============================================================================
// LEARNING: Using constants prevents typos and makes refactoring easier
const STORAGE_KEYS = {
  TRANSACTIONS: '@expense_tracker:transactions',
  // LEARNING: @app_name:key_name is a naming convention
  // The @ prefix helps avoid conflicts with other apps
};

// ==============================================================================
// SAVE TRANSACTIONS - Save to AsyncStorage
// ==============================================================================
// LEARNING: This is an async function - it returns a Promise
// We use async/await to handle asynchronous operations
export const saveTransactions = async (transactions) => {
  try {
    // LEARNING: try/catch handles errors gracefully
    // If something goes wrong, catch block runs instead of crashing

    // Convert JavaScript object to JSON string
    // LEARNING: AsyncStorage only stores strings, not objects
    const jsonValue = JSON.stringify(transactions);

    // Save to AsyncStorage
    // LEARNING: await pauses execution until operation completes
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, jsonValue);

    // Return true to indicate success
    return true;
  } catch (error) {
    // LEARNING: If save fails, catch the error
    console.error('Error saving transactions:', error);
    // Return false to indicate failure
    return false;
  }
};

// ==============================================================================
// LOAD TRANSACTIONS - Load from AsyncStorage
// ==============================================================================
// LEARNING: This function loads data and handles the case where no data exists
export const loadTransactions = async () => {
  try {
    // Get JSON string from AsyncStorage
    // LEARNING: getItem returns null if key doesn't exist
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);

    // LEARNING: If no data exists, return empty array (not null!)
    // This prevents errors when trying to map over transactions
    if (jsonValue === null) {
      return [];
    }

    // Convert JSON string back to JavaScript object
    // LEARNING: JSON.parse does the opposite of JSON.stringify
    const transactions = JSON.parse(jsonValue);

    return transactions;
  } catch (error) {
    console.error('Error loading transactions:', error);
    // LEARNING: On error, return empty array (safe default)
    // Better than returning null which could cause crashes
    return [];
  }
};

// ==============================================================================
// CLEAR ALL DATA - Delete all stored data (for testing/reset)
// ==============================================================================
// LEARNING: Useful for development and user-requested data reset
export const clearAllData = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

// ==============================================================================
// GET STORAGE INFO - Debug helper (for development)
// ==============================================================================
// LEARNING: Useful for debugging - see what's stored
export const getStorageInfo = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    console.log('AsyncStorage keys:', keys);

    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    console.log('Transactions data:', jsonValue);
  } catch (error) {
    console.error('Error getting storage info:', error);
  }
};

// ==============================================================================
// PHASE 4 LEARNING NOTES
// ==============================================================================
//
// 1. ASYNC/AWAIT - Handling Asynchronous Operations
//
//    async function myFunction() {
//      const result = await someAsyncOperation();
//      return result;
//    }
//
//    - async keyword: Declares function returns a Promise
//    - await keyword: Pauses execution until Promise resolves
//    - Makes async code look synchronous (easier to read)
//
//    Without async/await (older style):
//    someAsyncOperation()
//      .then(result => {
//        return result;
//      })
//      .catch(error => {
//        console.error(error);
//      });
//
//    With async/await (modern style):
//    try {
//      const result = await someAsyncOperation();
//      return result;
//    } catch (error) {
//      console.error(error);
//    }
//
// 2. WHY ASYNCSTORAGE IS ASYNC
//
//    - On mobile, storage operations access device disk
//    - Disk access is slower than memory access
//    - If synchronous, would freeze UI while reading/writing
//    - Async keeps app responsive during storage operations
//
// 3. TRY/CATCH - Error Handling
//
//    try {
//      // Code that might fail
//      await AsyncStorage.setItem('key', 'value');
//    } catch (error) {
//      // Code that runs if error occurs
//      console.error('Storage failed:', error);
//    }
//
//    Common storage errors:
//    - Disk full (storage limit reached)
//    - Permissions denied
//    - Invalid JSON (parse error)
//
//    WHY: Graceful failure - app continues working even if storage fails
//
// 4. JSON.stringify() and JSON.parse()
//
//    JavaScript Object → String (stringify):
//    const obj = { name: 'John', age: 30 };
//    const str = JSON.stringify(obj);
//    // str = '{"name":"John","age":30}'
//
//    String → JavaScript Object (parse):
//    const str = '{"name":"John","age":30}';
//    const obj = JSON.parse(str);
//    // obj = { name: 'John', age: 30 }
//
//    WHY: AsyncStorage only stores strings
//
// 5. NULL CHECKS - Defensive Programming
//
//    const value = await AsyncStorage.getItem('key');
//    if (value === null) {
//      return []; // Safe default
//    }
//
//    WHY: First time app runs, no data exists
//    Returning [] prevents "cannot map over null" errors
//
// 6. CONSTANTS FOR KEYS
//
//    const STORAGE_KEYS = {
//      TRANSACTIONS: '@expense_tracker:transactions'
//    };
//
//    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, data);
//
//    WHY:
//    - Prevents typos (auto-complete helps)
//    - Easy to change all occurrences
//    - Self-documenting code
//
// 7. WRAPPER FUNCTIONS - Abstraction
//
//    Instead of:
//    const data = JSON.parse(await AsyncStorage.getItem('key'));
//
//    We do:
//    const data = await loadTransactions();
//
//    WHY:
//    - Error handling in one place
//    - Easier to test
//    - Can swap storage implementation later
//    - Components don't need to know about JSON parsing
//
// ==============================================================================
