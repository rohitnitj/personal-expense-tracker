import api from './api';

export const expenseService = {
  /**
   * Get paginated, filtered, sorted expenses
   */
  getExpenses: async (params = {}) => {
    const response = await api.get('/expenses', { params });
    return response.data;
  },

  /**
   * Get single expense by ID
   */
  getExpense: async (id) => {
    const response = await api.get(`/expenses/${id}`);
    return response.data;
  },

  /**
   * Create new expense
   */
  createExpense: async (expenseData) => {
    const response = await api.post('/expenses', expenseData);
    return response.data;
  },

  /**
   * Update expense
   */
  updateExpense: async (id, expenseData) => {
    const response = await api.put(`/expenses/${id}`, expenseData);
    return response.data;
  },

  /**
   * Delete expense
   */
  deleteExpense: async (id) => {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
  },

  /**
   * Get dashboard statistics
   */
  getStats: async () => {
    const response = await api.get('/expenses/stats');
    return response.data;
  },

  /**
   * Get analytics (monthly trend)
   */
  getAnalytics: async (months = 6) => {
    const response = await api.get('/expenses/analytics', {
      params: { months },
    });
    return response.data;
  },

  /**
   * Export expenses as CSV download
   */
  exportCSV: async (params = {}) => {
    const response = await api.get('/expenses/export', {
      params,
      responseType: 'blob',
    });

    // Create download link
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `expenses_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};
