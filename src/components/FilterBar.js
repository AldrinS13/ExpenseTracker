// ==============================================================================
// FILTER BAR - Component for Filtering and Sorting Transactions
// ==============================================================================
// LEARNING: This is a reusable component for filtering and sorting
// WHY: Keeps filtering UI separate from list display logic

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { DEFAULT_CATEGORIES } from '../constants/categories';

// ==============================================================================
// FILTER BAR COMPONENT
// ==============================================================================
// LEARNING: This component manages its own local state for filter UI
// Then calls parent's onFilterChange callback when filters change
const FilterBar = ({ onFilterChange, onSortChange }) => {
  // ===========================================================================
  // STATE - Filter values
  // ===========================================================================
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // ===========================================================================
  // HANDLERS - Update filters
  // ===========================================================================

  // Handle search text change
  const handleSearchChange = (text) => {
    setSearchText(text);
    // LEARNING: Call parent's callback with updated filters
    onFilterChange({
      search: text,
      type: selectedType,
      category: selectedCategory,
    });
  };

  // Handle type filter change
  const handleTypeChange = (type) => {
    setSelectedType(type);
    onFilterChange({
      search: searchText,
      type: type,
      category: selectedCategory,
    });
  };

  // Handle category filter change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({
      search: searchText,
      type: selectedType,
      category: category,
    });
  };

  // Handle sort change
  const handleSortChange = (newSortBy) => {
    // LEARNING: If clicking same sort, toggle order
    let newOrder = sortOrder;
    if (newSortBy === sortBy) {
      newOrder = sortOrder === 'newest' || sortOrder === 'highest'
        ? (newSortBy === 'date' ? 'oldest' : 'lowest')
        : (newSortBy === 'date' ? 'newest' : 'highest');
      setSortOrder(newOrder);
    } else {
      setSortBy(newSortBy);
      newOrder = newSortBy === 'date' ? 'newest' : 'highest';
      setSortOrder(newOrder);
    }

    onSortChange(newSortBy, newOrder);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchText('');
    setSelectedType('all');
    setSelectedCategory('all');
    setSortBy('date');
    setSortOrder('newest');

    onFilterChange({
      search: '',
      type: 'all',
      category: 'all',
    });

    onSortChange('date', 'newest');
  };

  // ===========================================================================
  // RENDER
  // ===========================================================================
  return (
    <View style={styles.container}>
      {/* ================================================================== */}
      {/* SEARCH BAR */}
      {/* ================================================================== */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search transactions..."
        placeholderTextColor="#999"
        value={searchText}
        onChangeText={handleSearchChange}
        returnKeyType="search"
      />

      {/* ================================================================== */}
      {/* FILTER TOGGLE BUTTON */}
      {/* ================================================================== */}
      <TouchableOpacity
        style={styles.filterToggle}
        onPress={() => setShowFilters(!showFilters)}
      >
        <Text style={styles.filterToggleText}>
          🎚️ {showFilters ? 'Hide Filters' : 'Show Filters'}
        </Text>
      </TouchableOpacity>

      {/* ================================================================== */}
      {/* EXPANDABLE FILTER SECTION */}
      {/* ================================================================== */}
      {/* LEARNING: Conditional rendering - only show when showFilters is true */}
      {showFilters && (
        <View style={styles.filtersSection}>
          {/* TYPE FILTER */}
          <Text style={styles.filterLabel}>Type</Text>
          <View style={styles.filterRow}>
            {['all', 'income', 'expense'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterButton,
                  selectedType === type && styles.filterButtonActive,
                ]}
                onPress={() => handleTypeChange(type)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedType === type && styles.filterButtonTextActive,
                  ]}
                >
                  {type === 'all' ? 'All' : type === 'income' ? '💰 Income' : '💸 Expense'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* CATEGORY FILTER */}
          <Text style={styles.filterLabel}>Category</Text>
          <View style={styles.categoryRow}>
            <TouchableOpacity
              style={[
                styles.categoryFilterButton,
                selectedCategory === 'all' && styles.categoryFilterButtonActive,
              ]}
              onPress={() => handleCategoryChange('all')}
            >
              <Text style={styles.categoryFilterText}>All</Text>
            </TouchableOpacity>

            {DEFAULT_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryFilterButton,
                  selectedCategory === cat.id && styles.categoryFilterButtonActive,
                ]}
                onPress={() => handleCategoryChange(cat.id)}
              >
                <Text style={styles.categoryFilterIcon}>{cat.icon}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* SORT OPTIONS */}
          <Text style={styles.filterLabel}>Sort By</Text>
          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                sortBy === 'date' && styles.filterButtonActive,
              ]}
              onPress={() => handleSortChange('date')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  sortBy === 'date' && styles.filterButtonTextActive,
                ]}
              >
                📅 Date {sortBy === 'date' && (sortOrder === 'newest' ? '↓' : '↑')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                sortBy === 'amount' && styles.filterButtonActive,
              ]}
              onPress={() => handleSortChange('amount')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  sortBy === 'amount' && styles.filterButtonTextActive,
                ]}
              >
                💵 Amount {sortBy === 'amount' && (sortOrder === 'highest' ? '↓' : '↑')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* CLEAR FILTERS BUTTON */}
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearFilters}
          >
            <Text style={styles.clearButtonText}>Clear All Filters</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// ==============================================================================
// STYLES
// ==============================================================================
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },

  // Search input
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
  },

  // Filter toggle button
  filterToggle: {
    backgroundColor: '#1DB954',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  filterToggleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Filters section
  filtersSection: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },

  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },

  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },

  filterButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  filterButtonActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#1DB954',
  },

  filterButtonText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },

  filterButtonTextActive: {
    color: '#1DB954',
    fontWeight: '600',
  },

  // Category filter
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },

  categoryFilterButton: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 8,
    minWidth: 45,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  categoryFilterButtonActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#1DB954',
  },

  categoryFilterText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },

  categoryFilterIcon: {
    fontSize: 20,
  },

  // Clear button
  clearButton: {
    backgroundColor: '#F44336',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  clearButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

// ==============================================================================
// EXPORT
// ==============================================================================
export default FilterBar;

// ==============================================================================
// PHASE 6 LEARNING NOTES
// ==============================================================================
//
// 1. CONTROLLED COMPONENT PATTERN
//
//    <TextInput value={searchText} onChangeText={setSearchText} />
//    - Component controls its own state
//    - Calls parent callback when state changes
//    - Parent decides what to do with the data
//
// 2. CALLBACK PROPS
//
//    <FilterBar onFilterChange={(filters) => { }} />
//    - Parent passes function as prop
//    - Child calls function with data
//    - One-way data flow: parent → child (props), child → parent (callbacks)
//
// 3. LOCAL STATE VS LIFTED STATE
//
//    Local state (in FilterBar):
//    - UI state (showFilters, searchText, selected filters)
//    - Doesn't need to be shared with siblings
//
//    Lifted state (in ExpenseListScreen):
//    - Filtered/sorted transactions
//    - Needs to be used by FlatList
//
// 4. CONDITIONAL RENDERING
//
//    {showFilters && <View>...</View>}
//    - Logical AND operator
//    - If showFilters is false, nothing renders
//    - If showFilters is true, View renders
//    - WHY: Show/hide filters panel
//
// 5. TOGGLING STATE
//
//    setShowFilters(!showFilters)
//    - ! is NOT operator (flips boolean)
//    - true becomes false, false becomes true
//    - WHY: Toggle between two states with one function
//
// 6. ARRAY.MAP() FOR DYNAMIC BUTTONS
//
//    {['all', 'income', 'expense'].map(type => <Button key={type} />)}
//    - Create buttons from array of values
//    - DRY: Don't repeat button code 3 times
//    - Easy to add new types
//
// 7. COMPLEX STATE UPDATES
//
//    const handleSortChange = (newSortBy) => {
//      if (newSortBy === sortBy) {
//        // Toggle order
//      } else {
//        // Change sort type
//      }
//    }
//
//    - Multiple state values depend on each other
//    - Logic ensures consistent state
//
// ==============================================================================
