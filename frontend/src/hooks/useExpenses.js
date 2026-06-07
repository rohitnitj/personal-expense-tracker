import { useState, useCallback } from 'react';
import { expenseService } from '../services/expenseService';
import toast from 'react-hot-toast';

/**
 * Custom hook for expense CRUD operations with loading/error states
 */
export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchExpenses = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getExpenses(params);
      setExpenses(data.data.expenses);
      setPagination(data.data.pagination);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch expenses';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createExpense = useCallback(async (expenseData) => {
    setLoading(true);
    try {
      const data = await expenseService.createExpense(expenseData);
      toast.success('Expense added successfully!');
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create expense';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateExpense = useCallback(async (id, expenseData) => {
    setLoading(true);
    try {
      const data = await expenseService.updateExpense(id, expenseData);
      toast.success('Expense updated successfully!');
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update expense';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteExpense = useCallback(async (id) => {
    try {
      await expenseService.deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
      toast.success('Expense deleted successfully!');
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete expense';
      toast.error(message);
      throw err;
    }
  }, []);

  return {
    expenses,
    pagination,
    loading,
    error,
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  };
};
