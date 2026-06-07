import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../utils/constants';
import { formatDateForInput } from '../utils/formatters';

const ExpenseForm = ({ initialData = null, onSubmit, loading = false }) => {
  const navigate = useNavigate();
  const isEdit = !!initialData;

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: formatDateForInput(new Date()),
    notes: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        amount: initialData.amount || '',
        category: initialData.category || '',
        date: formatDateForInput(initialData.date) || formatDateForInput(new Date()),
        notes: initialData.notes || '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.amount || Number(formData.amount) <= 0)
      newErrors.amount = 'Enter a valid amount';
    if (!formData.category) newErrors.category = 'Select a category';
    if (!formData.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onSubmit({
        ...formData,
        amount: Number(formData.amount),
      });
      navigate('/expenses');
    } catch (err) {
      // Error handled by parent
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label htmlFor="title" className="label">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Lunch at restaurant"
          className={`input ${errors.title ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
          maxLength={100}
        />
        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
      </div>

      {/* Amount & Category row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="amount" className="label">Amount (₹)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            className={`input ${errors.amount ? 'border-red-400' : ''}`}
            min="0"
            step="0.01"
          />
          {errors.amount && <p className="mt-1 text-xs text-red-500">{errors.amount}</p>}
        </div>
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`input select ${errors.category ? 'border-red-400' : ''}`}
          >
            <option value="">Select category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.icon} {cat.label}
              </option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
        </div>
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="label">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`input ${errors.date ? 'border-red-400' : ''}`}
        />
        {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="label">
          Notes <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add any additional details..."
          className="input min-h-[100px] resize-y"
          maxLength={500}
          rows={3}
        />
        <p className="mt-1 text-xs text-slate-400 text-right">
          {formData.notes.length}/500
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary flex-1 sm:flex-none"
          id="expense-submit-btn"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin-slow" />
              {isEdit ? 'Updating...' : 'Adding...'}
            </>
          ) : (
            <>{isEdit ? 'Update Expense' : 'Add Expense'}</>
          )}
        </button>
        <button
          type="button"
          onClick={() => navigate('/expenses')}
          className="btn btn-secondary"
          id="expense-cancel-btn"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
