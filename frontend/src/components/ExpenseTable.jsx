import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi2';
import { formatCurrency, formatDate, truncateText } from '../utils/formatters';
import { getCategoryInfo } from '../utils/constants';
import ConfirmModal from './ConfirmModal';

const ExpenseTable = ({ expenses, onDelete, loading }) => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = async () => {
    if (deleteId) {
      await onDelete(deleteId);
      setDeleteId(null);
    }
  };

  if (loading) {
    return (
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                {['Title', 'Category', 'Amount', 'Date', 'Notes', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, i) => (
                <tr key={i} className="border-b border-slate-50 dark:border-slate-700/50">
                  {[...Array(6)].map((_, j) => (
                    <td key={j} className="px-5 py-4">
                      <div className="h-4 rounded-lg animate-shimmer" style={{ width: `${60 + j * 10}%` }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card overflow-hidden animate-fade-in">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                {['Title', 'Category', 'Amount', 'Date', 'Notes', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense, index) => {
                const cat = getCategoryInfo(expense.category);
                return (
                  <tr
                    key={expense._id}
                    className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {truncateText(expense.title, 25)}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="badge"
                        style={{
                          backgroundColor: cat.bgColor,
                          color: cat.color,
                        }}
                      >
                        <span className="mr-1">{cat.icon}</span>
                        {cat.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {formatCurrency(expense.amount)}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {formatDate(expense.date)}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-400 dark:text-slate-500">
                        {truncateText(expense.notes, 20) || '—'}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => navigate(`/expenses/${expense._id}`)}
                          className="p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-400 hover:text-indigo-500 transition-colors"
                          title="Edit"
                        >
                          <HiOutlinePencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(expense._id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </>
  );
};

export default ExpenseTable;
