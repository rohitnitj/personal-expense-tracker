import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import ExpenseForm from '../components/ExpenseForm';
import SkeletonLoader from '../components/SkeletonLoader';
import { useExpenses } from '../hooks/useExpenses';
import { expenseService } from '../services/expenseService';
import toast from 'react-hot-toast';

const EditExpense = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateExpense, loading: updating } = useExpenses();
  const [expense, setExpense] = useState(null);
  const [loadingExpense, setLoadingExpense] = useState(true);

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const data = await expenseService.getExpense(id);
        setExpense(data.data.expense);
      } catch (err) {
        toast.error('Expense not found');
        navigate('/expenses');
      } finally {
        setLoadingExpense(false);
      }
    };
    fetchExpense();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    await updateExpense(id, formData);
  };

  if (loadingExpense) {
    return (
      <div className="page-container">
        <div className="max-w-2xl mx-auto">
          <SkeletonLoader type="card" count={1} />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center">
              <HiOutlinePencilSquare className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                Edit Expense
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Update the details of your expense
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="card p-6 animate-slide-in-up">
          <ExpenseForm
            initialData={expense}
            onSubmit={handleSubmit}
            loading={updating}
          />
        </div>
      </div>
    </div>
  );
};

export default EditExpense;
