// Test script for filters functionality

// Mock filter functions (same logic as in filters.js)
function applyFilters(business, filters) {
  if (!filters || Object.keys(filters).length === 0) {
    return true;
  }
