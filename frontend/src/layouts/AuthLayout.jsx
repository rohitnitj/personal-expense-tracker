import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiOutlineCurrencyRupee } from 'react-icons/hi2';

const AuthLayout = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="animate-spin-slow w-8 h-8 border-3 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900">
      {/* Left: Decorative panel (hidden on mobile) */}
      <div
        className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #312E81 0%, #1E1B4B 40%, #0F172A 100%)',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />

        <div className="relative z-10 max-w-md text-center px-8">
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
            <HiOutlineCurrencyRupee className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">
            ExpenseFlow
          </h1>
          <p className="text-lg text-indigo-200 leading-relaxed">
            Take control of your finances. Track expenses, analyze spending patterns, and make smarter money decisions.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { label: 'Track', desc: 'Every rupee' },
              { label: 'Analyze', desc: 'Your patterns' },
              { label: 'Save', desc: 'More money' },
            ].map((item) => (
              <div
                key={item.label}
                className="py-4 px-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <p className="text-white font-bold text-lg">{item.label}</p>
                <p className="text-indigo-300 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Auth form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
