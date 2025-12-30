// ==============================================================================
// TRANSACTION CONTEXT - Global State Container
// ==============================================================================
// LEARNING: Context is React's built-in solution for global state
// WHY: Eliminates props drilling - components access data directly without passing through parents

// Import React and createContext
// LEARNING: createContext is a React function that creates a Context object
import { createContext } from 'react';

// ==============================================================================
// CREATE CONTEXT
// ==============================================================================
// LEARNING: createContext() creates a Context object
// This object has two components:
// 1. Provider - Makes state available to children
// 2. Consumer - Reads state from Provider (we'll use useContext hook instead)

// LEARNING: We provide undefined as default value
// This ensures useTransactions() will throw a helpful error if used outside Provider
export const TransactionContext = createContext(undefined);

// LEARNING: Default value is used when component doesn't have Provider above it
// We use undefined so our custom hook can detect this and show a helpful error

// ==============================================================================
// PHASE 5 LEARNING NOTES
// ==============================================================================
//
// 1. WHAT IS CONTEXT?
//
//    Context provides a way to pass data through the component tree
//    without having to pass props manually at every level.
//
//    Before Context (Props Drilling):
//    App → Navigator → Screen → Component → SubComponent
//    (Props passed through every level, even if intermediate components don't use them)
//
//    With Context:
//    App (Provider)
//      └─ Navigator (doesn't need props)
//           └─ Screen (useContext - gets data directly!)
//                └─ Component (useContext - gets data directly!)
//
// 2. WHEN TO USE CONTEXT
//
//    ✅ Good use cases:
//    - Global app state (user, theme, language, etc.)
//    - Data needed by many components at different nesting levels
//    - Avoiding prop drilling through 3+ levels
//
//    ❌ Not ideal for:
//    - Frequently changing state (can cause performance issues)
//    - State only used by one component
//    - Simple parent-child communication (props work fine)
//
// 3. CONTEXT vs PROPS vs REDUX
//
//    Props:
//    - Parent → Child communication
//    - Explicit data flow (easy to trace)
//    - Best for simple, direct relationships
//
//    Context:
//    - Global state accessible anywhere
//    - Eliminates props drilling
//    - Best for app-wide state
//
//    Redux (not covered in this tutorial):
//    - More powerful state management
//    - Time-travel debugging, middleware
//    - Best for very complex state
//
// 4. createContext SIGNATURE
//
//    const MyContext = createContext(defaultValue);
//
//    - defaultValue: Used when component doesn't have a Provider above it
//    - Usually undefined (we always use Provider)
//    - Returns Context object with Provider and Consumer
//
// ==============================================================================
