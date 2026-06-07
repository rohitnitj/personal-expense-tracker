import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { expenseService } from '../services/expenseService';
import SkeletonLoader from '../components/SkeletonLoader';
import { formatCurrency } from '../utils/formatters';
import { getCategoryInfo, CHART_COLORS } from '../utils/constants';
import toast from 'react-hot-toast';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [months, setMonths] = useState(6);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          expenseService.getStats(),
          expenseService.getAnalytics(months),
        ]);
        setStats(statsRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        toast.error('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [months]);

  if (loading) {
    return (
      <div className="page-container space-y-6">
        <SkeletonLoader type="chart" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonLoader type="chart" />
          <SkeletonLoader type="chart" />
        </div>
      </div>
    );
  }

  const categoryData = stats?.categoryBreakdown.map((item) => {
    const cat = getCategoryInfo(item.category);
    return {
      name: item.category,
      value: item.total,
      count: item.count,
      fill: cat.color,
    };
  }) || [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="card p-3 shadow-xl border-0">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
          <p className="text-sm text-indigo-500 font-medium mt-1">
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
            Analytics
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dive deep into your spending patterns
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[3, 6, 12].map((m) => (
            <button
              key={m}
              onClick={() => setMonths(m)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                months === m
                  ? 'gradient-primary text-white shadow-md shadow-indigo-500/25'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              id={`months-${m}-btn`}
            >
              {m}M
            </button>
          ))}
        </div>
      </div>

      {/* Monthly Spending Bar Chart */}
      <div className="card p-5 animate-fade-in">
        <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-4">
          Monthly Spending Overview
        </h3>
        {analytics?.monthlyTrend.length > 0 ? (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={analytics.monthlyTrend} barCategoryGap="20%">
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.8} />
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
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="total"
                fill="url(#barGradient)"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-64 flex items-center justify-center text-sm text-slate-400">
            No data available for this period
          </div>
        )}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="card p-5 animate-fade-in delay-100">
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-4">
            Spending by Category
          </h3>
          {categoryData.length > 0 ? (
            <div className="space-y-3">
              {categoryData.map((item) => {
                const pct = stats.totalExpenses > 0
                  ? ((item.value / stats.totalExpenses) * 100).toFixed(1)
                  : 0;
                const cat = getCategoryInfo(item.name);
                return (
                  <div key={item.name} className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-base"
                      style={{ backgroundColor: cat.bgColor }}
                    >
                      {cat.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                          {item.name}
                        </span>
                        <span className="text-sm font-bold text-slate-800 dark:text-white">
                          {formatCurrency(item.value)}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: cat.color,
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-400 w-10 text-right">
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-sm text-slate-400">
              No category data available
            </div>
          )}
        </div>

        {/* Spending Summary */}
        <div className="card p-5 animate-fade-in delay-200">
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-4">
            Spending Summary
          </h3>
          <div className="space-y-4">
            {[
              {
                label: 'Total Spent',
                value: formatCurrency(stats?.totalExpenses || 0),
                color: '#6366F1',
              },
              {
                label: 'This Month',
                value: formatCurrency(stats?.monthlyExpenses || 0),
                color: '#10B981',
              },
              {
                label: 'Total Transactions',
                value: stats?.totalCount || 0,
                color: '#F97316',
              },
              {
                label: 'Average per Transaction',
                value: formatCurrency(
                  stats?.totalCount > 0
                    ? stats.totalExpenses / stats.totalCount
                    : 0
                ),
                color: '#EC4899',
              },
              {
                label: 'Top Category',
                value: categoryData[0]?.name || 'N/A',
                color: '#8B5CF6',
              },
              {
                label: 'Top Category Spend',
                value: categoryData[0] ? formatCurrency(categoryData[0].value) : '₹0',
                color: '#06B6D4',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
