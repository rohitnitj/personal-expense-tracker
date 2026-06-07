/**
 * Category definitions with display colors and icons
 */
export const CATEGORIES = [
  { value: 'Food', label: 'Food', color: '#F97316', bgColor: '#FFF7ED', icon: '🍔' },
  { value: 'Travel', label: 'Travel', color: '#3B82F6', bgColor: '#EFF6FF', icon: '✈️' },
  { value: 'Shopping', label: 'Shopping', color: '#EC4899', bgColor: '#FDF2F8', icon: '🛍️' },
  { value: 'Entertainment', label: 'Entertainment', color: '#8B5CF6', bgColor: '#F5F3FF', icon: '🎬' },
  { value: 'Education', label: 'Education', color: '#06B6D4', bgColor: '#ECFEFF', icon: '📚' },
  { value: 'Health', label: 'Health', color: '#10B981', bgColor: '#ECFDF5', icon: '💊' },
  { value: 'Bills', label: 'Bills', color: '#EF4444', bgColor: '#FEF2F2', icon: '📄' },
  { value: 'Other', label: 'Other', color: '#6B7280', bgColor: '#F9FAFB', icon: '📦' },
];

/**
 * Chart colors matching categories
 */
export const CHART_COLORS = [
  '#F97316', '#3B82F6', '#EC4899', '#8B5CF6',
  '#06B6D4', '#10B981', '#EF4444', '#6B7280',
];

/**
 * Sort options for expense listing
 */
export const SORT_OPTIONS = [
  { value: '-date', label: 'Latest First' },
  { value: 'date', label: 'Oldest First' },
  { value: '-amount', label: 'Highest Amount' },
  { value: 'amount', label: 'Lowest Amount' },
];

/**
 * Pagination defaults
 */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMIT_OPTIONS: [5, 10, 20, 50],
};

/**
 * Get category info by value
 */
export const getCategoryInfo = (categoryValue) => {
  return CATEGORIES.find((c) => c.value === categoryValue) || CATEGORIES[CATEGORIES.length - 1];
};
