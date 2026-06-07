import { HiOutlinePlusCircle, HiOutlineInboxStack } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

const EmptyState = ({ title, message, showAction = true }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
        <HiOutlineInboxStack className="w-10 h-10 text-slate-300 dark:text-slate-600" />
      </div>
      <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
        {title || 'No expenses yet'}
      </h3>
      <p className="mt-2 text-sm text-slate-400 dark:text-slate-500 max-w-sm leading-relaxed">
        {message || 'Start tracking your expenses by adding your first one. It only takes a few seconds!'}
      </p>
      {showAction && (
        <button
          onClick={() => navigate('/expenses/add')}
          className="btn btn-primary mt-6"
          id="empty-state-add-btn"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          Add Your First Expense
        </button>
      )}
    </div>
  );
};

export default EmptyState;
