import { HiOutlinePlusCircle } from 'react-icons/hi2';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../hooks/useExpenses';

const AddExpense = () => {
  const { createExpense, loading } = useExpenses();

  return (
    <div className="page-container">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <HiOutlinePlusCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                Add Expense
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Record a new expense to your tracker
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="card p-6 animate-slide-in-up">
          <ExpenseForm onSubmit={createExpense} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default AddExpense;
