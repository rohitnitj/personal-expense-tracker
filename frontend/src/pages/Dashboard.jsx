import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HiOutlineBanknotes,
  HiOutlineCalendarDays,
  HiOutlineChartPie,
  HiOutlineArrowTrendingUp,
  HiOutlinePlusCircle,
} from 'react-icons/hi2';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { expenseService } from '../services/expenseService';
import StatsCard from '../components/StatsCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { formatCurrency, formatDate, formatRelativeDate } from '../utils/formatters';
import { getCategoryInfo, CHART_COLORS } from '../utils/constants';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          expenseService.getStats(),
          expenseService.getAnalytics(6),
        ]);
        setStats(statsRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="page-container space-y-6">
        <SkeletonLoader type="stats" count={4} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonLoader type="chart" />
          <SkeletonLoader type="chart" />
        </div>
        <SkeletonLoader type="list" count={5} />
      </div>
    );
  }

  if (!stats || stats.totalCount === 0) {
    return (
      <div className="page-container">
        <EmptyState
          title="Welcome to ExpenseFlow!"
          message="You haven't added any expenses yet. Start tracking your spending to see your dashboard come to life."
        />
      </div>
    );
  }

  const pieData = stats.categoryBreakdown.map((item) => ({
    name: item.category,
    value: item.total,
    count: item.count,
  }));

  const CustomTooltipPie = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const cat = getCategoryInfo(data.name);
      return (
        <div className="card p-3 shadow-xl border-0">
          <div className="flex items-center gap-2 mb-1">
            <span>{cat.icon}</span>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {data.name}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {formatCurrency(data.value)} • {data.payload.count} expenses
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomTooltipArea = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="card p-3 shadow-xl border-0">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
          <p className="text-sm text-indigo-500 font-medium">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your financial overview at a glance
          </p>
        </div>
        <button
          onClick={() => navigate('/expenses/add')}
          className="btn btn-primary"
          id="dashboard-add-btn"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          Add Expense
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Expenses"
          value={formatCurrency(stats.totalExpenses)}
          subtitle={`${stats.totalCount} transactions`}
          icon={HiOutlineBanknotes}
          iconColor="#6366F1"
          iconBg="#EEF2FF"
          delay={0}
        />
        <StatsCard
          title="This Month"
          value={formatCurrency(stats.monthlyExpenses)}
          subtitle={`${stats.monthlyCount} transactions`}
          icon={HiOutlineCalendarDays}
          iconColor="#10B981"
          iconBg="#ECFDF5"
          delay={100}
        />
        <StatsCard
          title="Categories Used"
          value={stats.categoryBreakdown.length}
          subtitle="active categories"
          icon={HiOutlineChartPie}
          iconColor="#F97316"
          iconBg="#FFF7ED"
          delay={200}
        />
        <StatsCard
          title="Avg. per Transaction"
          value={formatCurrency(
            stats.totalCount > 0 ? stats.totalExpenses / stats.totalCount : 0
          )}
          subtitle="across all expenses"
          icon={HiOutlineArrowTrendingUp}
          iconColor="#EC4899"
          iconBg="#FDF2F8"
          delay={300}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <div className="card p-5 animate-fade-in delay-200">
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-4">
            Monthly Spending Trend
          </h3>
          {analytics && analytics.monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={analytics.monthlyTrend}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(val) => `₹${val >= 1000 ? `${(val / 1000).toFixed(0)}K` : val}`}
                />
                <Tooltip content={<CustomTooltipArea />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#6366F1"
                  strokeWidth={2.5}
                  fill="url(#colorTotal)"
                  dot={{ r: 4, fill: '#6366F1', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-sm text-slate-400">
              No trend data available
            </div>
          )}
        </div>

        {/* Category Distribution */}
        <div className="card p-5 animate-fade-in delay-300">
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-4">
            Category Distribution
          </h3>
          {pieData.length > 0 ? (
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => {
                      const cat = getCategoryInfo(entry.name);
                      return <Cell key={entry.name} fill={cat.color} />;
                    })}
                  </Pie>
                  <Tooltip content={<CustomTooltipPie />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-2 w-full max-w-sm">
                {pieData.map((item) => {
                  const cat = getCategoryInfo(item.name);
                  const pct = ((item.value / stats.totalExpenses) * 100).toFixed(1);
                  return (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {cat.icon} {item.name}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 ml-auto">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-sm text-slate-400">
              No category data available
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card animate-fade-in delay-400">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200">
            Recent Transactions
          </h3>
          <button
            onClick={() => navigate('/expenses')}
            className="text-sm font-medium text-indigo-500 hover:text-indigo-600 transition-colors"
            id="view-all-btn"
          >
            View all →
          </button>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
          {stats.recentTransactions.map((expense) => {
            const cat = getCategoryInfo(expense.category);
            return (
              <div
                key={expense._id}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                onClick={() => navigate(`/expenses/${expense._id}`)}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                  style={{ backgroundColor: cat.bgColor }}
                >
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                    {expense.title}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    {cat.label} • {formatRelativeDate(expense.date)}
                  </p>
                </div>
                <p className="text-sm font-bold text-slate-800 dark:text-white flex-shrink-0">
                  {formatCurrency(expense.amount)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
