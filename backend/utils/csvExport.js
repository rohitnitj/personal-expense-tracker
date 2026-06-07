/**
 * Convert an array of expense objects to a CSV string
 * @param {Array} expenses - Array of expense documents
 * @returns {string} CSV formatted string
 */
const convertToCSV = (expenses) => {
  const headers = ['Title', 'Amount', 'Category', 'Date', 'Notes', 'Created At'];

  const escapeCSV = (value) => {
    if (value === null || value === undefined) return '';
    const str = String(value);
    // Wrap in quotes if value contains comma, quote, or newline
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = expenses.map((expense) => {
    return [
      escapeCSV(expense.title),
      escapeCSV(expense.amount),
      escapeCSV(expense.category),
      escapeCSV(new Date(expense.date).toLocaleDateString('en-US')),
      escapeCSV(expense.notes || ''),
      escapeCSV(new Date(expense.createdAt).toLocaleDateString('en-US')),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};

module.exports = { convertToCSV };
