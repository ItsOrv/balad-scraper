// Filter system for scraped business data

/**
 * Apply filters to a business data object
 * @param {Object} business - Business data object
 * @param {Object} filters - Filter criteria
 * @returns {boolean} - True if business matches filters
 */
function applyFilters(business, filters) {
  // Filter by business name (text search)
  if (filters.businessName && filters.businessName.trim() !== '') {
    const name = (business.name || '').toLowerCase();
    const searchTerm = filters.businessName.toLowerCase();
    if (!name.includes(searchTerm)) {
      return false;
    }
  }

