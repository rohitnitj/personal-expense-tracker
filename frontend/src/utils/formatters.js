import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';

/**
 * Format currency amount
 * @param {number} amount
 * @param {string} currency - Currency code (default: INR)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format date for display
 * @param {string|Date} date
 * @param {string} pattern - date-fns format pattern
 * @returns {string} Formatted date
 */
export const formatDate = (date, pattern = 'dd MMM yyyy') => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return 'Invalid date';
  return format(d, pattern);
};

/**
 * Format date as relative time (e.g., "2 hours ago")
 * @param {string|Date} date
 * @returns {string} Relative time string
 */
export const formatRelativeDate = (date) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return 'Invalid date';
  return formatDistanceToNow(d, { addSuffix: true });
};

/**
 * Format date for input[type=date]
 * @param {string|Date} date
 * @returns {string} YYYY-MM-DD format
 */
export const formatDateForInput = (date) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '';
  return format(d, 'yyyy-MM-dd');
};

/**
 * Abbreviate large numbers (e.g., 1000 → 1K)
 * @param {number} num
 * @returns {string}
 */
export const abbreviateNumber = (num) => {
  if (num >= 10000000) return (num / 10000000).toFixed(1) + 'Cr';
  if (num >= 100000) return (num / 100000).toFixed(1) + 'L';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

/**
 * Truncate text with ellipsis
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncateText = (text, maxLength = 30) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
