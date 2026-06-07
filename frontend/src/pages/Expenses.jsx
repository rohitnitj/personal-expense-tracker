import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePlusCircle, HiOutlineArrowDownTray } from 'react-icons/hi2';
import { useExpenses } from '../hooks/useExpenses';
import { useDebounce } from '../hooks/useDebounce';
import { expenseService } from '../services/expenseService';
import ExpenseTable from '../components/ExpenseTable';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const Expenses = () => {
  const navigate = useNavigate();
  const { expenses, pagination, loading, fetchExpenses, deleteExpense } = useExpenses();
  const [exporting, setExporting] = useState(false);

  const [filters, setFilters] = useState({
    search: '',
    sort: '-date',
    category: '',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: '',
    page: 1,
    limit: 10,
  });

  const debouncedSearch = useDebounce(filters.search, 400);

  // Build query params from filters
  const buildParams = useCallback(() => {
    const params = {
      page: filters.page,
      limit: filters.limit,
      sort: filters.sort,
    };
    if (debouncedSearch) params.search = debouncedSearch;
    if (filters.category) params.category = filters.category;
    if (filters.startDate) params.startDate = filters.startDate;
    if (filters.endDate) params.endDate = filters.endDate;
    if (filters.minAmount) params.minAmount = filters.minAmount;
    if (filters.maxAmount) params.maxAmount = filters.maxAmount;
    return params;
  }, [filters, debouncedSearch]);

  useEffect(() => {
    fetchExpenses(buildParams());
  }, [debouncedSearch, filters.sort, filters.category, filters.startDate, filters.endDate, filters.minAmount, filters.maxAmount, filters.page, filters.limit]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key !== 'page' ? 1 : value, // Reset to page 1 on filter change
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      sort: '-date',
      category: '',
      startDate: '',
      endDate: '',
      minAmount: '',
      maxAmount: '',
      page: 1,
      limit: 10,
    });
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const params = buildParams();
      delete params.page;
      delete params.limit;
      await expenseService.exportCSV(params);
      toast.success('Expenses exported successfully!');
    } catch (err) {
      toast.error('Failed to export expenses');
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    // Refetch current page
    fetchExpenses(buildParams());
  };

  const handlePageChange = (page) => {
    handleFilterChange('page', page);
  };

  return (
    <div className="page-container space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
            Expenses
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage and track all your expenses
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            disabled={exporting || !expenses.length}
            className="btn btn-secondary"
            id="export-csv-btn"
          >
            <HiOutlineArrowDownTray className="w-4 h-4" />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <button
            onClick={() => navigate('/expenses/add')}
            className="btn btn-primary"
            id="add-expense-btn"
          >
            <HiOutlinePlusCircle className="w-5 h-5" />
            Add Expense
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <SearchFilter
        filters={filters}
        onFilterChange={handleFilterChange}
        onClear={handleClearFilters}
      />

      {/* Table or Empty State */}
      {!loading && expenses.length === 0 ? (
        <EmptyState
          title="No expenses found"
          message={
            filters.search || filters.category || filters.startDate
              ? 'Try adjusting your filters to find what you\'re looking for.'
              : 'Start by adding your first expense to see them here.'
          }
          showAction={!filters.search && !filters.category}
        />
      ) : (
        <>
          <ExpenseTable
            expenses={expenses}
            onDelete={handleDelete}
            loading={loading}
          />

          {/* Pagination */}
          {pagination && (
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Expenses;
