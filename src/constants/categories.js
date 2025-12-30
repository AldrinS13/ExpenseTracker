// ==============================================================================
// CATEGORIES - Default Transaction Categories
// ==============================================================================
// LEARNING: This is a constants file - data that doesn't change during app runtime
// WHY separate file: Easy to modify categories in one place, reusable across app

// ==============================================================================
// DEFAULT CATEGORIES ARRAY
// ==============================================================================
// LEARNING: This is an array of objects
// Each object represents one category with its properties
export const DEFAULT_CATEGORIES = [
  {
    id: 'food',           // Unique identifier (used as key in React)
    name: 'Food',         // Display name shown to user
    icon: '🍔',          // Emoji for visual identification
  },
  {
    id: 'transport',
    name: 'Transport',
    icon: '🚗',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: '🎬',
  },
  {
    id: 'utilities',
    name: 'Utilities',
    icon: '💡',
  },
  {
    id: 'shopping',
    name: 'Shopping',
    icon: '🛍️',
  },
  {
    id: 'health',
    name: 'Health',
    icon: '🏥',
  },
  {
    id: 'salary',
    name: 'Salary',
    icon: '💰',
  },
  {
    id: 'other',
    name: 'Other',
    icon: '📌',
  },
];

// ==============================================================================
// PHASE 2 LEARNING NOTES
// ==============================================================================
//
// 1. EXPORT vs EXPORT DEFAULT:
//    - export const DEFAULT_CATEGORIES = [...] (named export)
//      Import with: import { DEFAULT_CATEGORIES } from './categories'
//    - export default [...] (default export)
//      Import with: import categories from './categories'
//    WHY: Named exports are better when you have multiple exports from one file
//
// 2. ARRAY OF OBJECTS:
//    - Each category is an object: { id: 'food', name: 'Food', icon: '🍔' }
//    - The array contains multiple category objects
//    - Access: DEFAULT_CATEGORIES[0].name returns 'Food'
//
// 3. WHY CONSTANTS FILE:
//    - Central place for app-wide data
//    - Easy to modify (change once, affects whole app)
//    - Reusable across multiple components
//    - In Phase 7, we'll make categories dynamic (user can add/edit)
//
// ==============================================================================
