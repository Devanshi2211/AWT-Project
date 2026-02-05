// Dashboard Page with Role-based Widgets
'use client';

import { useEffect, useState } from 'react';

interface DashboardStats {
  totalIncome: number;
  totalExpense: number;
  monthlyIncome: number;
  monthlyExpense: number;
  userCount?: number; // Admin only
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [user, setUser] = useState<{ role: 'ADMIN' | 'USER' } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [userRes, expensesRes, incomesRes, usersRes] = await Promise.all([
        fetch('/api/me'),
        fetch('/api/expenses?limit=1000'),
        fetch('/api/incomes?limit=1000'),
        fetch('/api/users').catch(() => null), // Only for admin
      ]);

      const userData = await userRes.json();
      const expensesData = await expensesRes.json();
      const incomesData = await incomesRes.json();

      if (userData.user) {
        setUser(userData.user);
      }

      // Calculate totals
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const expenses = expensesData.expenses || [];
      const incomes = incomesData.incomes || [];

      const totalExpense = expenses.reduce(
        (sum: number, exp: any) => sum + Number(exp.amount),
        0
      );
      const totalIncome = incomes.reduce(
        (sum: number, inc: any) => sum + Number(inc.amount),
        0
      );

      const monthlyExpense = expenses
        .filter((exp: any) => {
          const expDate = new Date(exp.expenseDate);
          return (
            expDate.getMonth() === currentMonth &&
            expDate.getFullYear() === currentYear
          );
        })
        .reduce((sum: number, exp: any) => sum + Number(exp.amount), 0);

      const monthlyIncome = incomes
        .filter((inc: any) => {
          const incDate = new Date(inc.incomeDate);
          return (
            incDate.getMonth() === currentMonth &&
            incDate.getFullYear() === currentYear
          );
        })
        .reduce((sum: number, inc: any) => sum + Number(inc.amount), 0);

      const statsData: DashboardStats = {
        totalIncome,
        totalExpense,
        monthlyIncome,
        monthlyExpense,
      };

      if (userData.user?.role === 'ADMIN' && usersRes) {
        const usersData = await usersRes.json();
        statsData.userCount = usersData.users?.length || 0;
      }

      setStats(statsData);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Error loading dashboard data</div>
      </div>
    );
  }

  const netAmount = stats.totalIncome - stats.totalExpense;
  const monthlyNet = stats.monthlyIncome - stats.monthlyExpense;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          {user?.role === 'ADMIN'
            ? 'Overview of all expenses and incomes'
            : 'Your expense and income summary'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Income */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl">💵</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">
                    Total Income
                  </dt>
                  <dd className="text-lg font-semibold text-emerald-600">
                    ₹{stats.totalIncome.toFixed(2)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Total Expense */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl">💰</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">
                    Total Expense
                  </dt>
                  <dd className="text-lg font-semibold text-red-600">
                    ₹{stats.totalExpense.toFixed(2)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Income */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl">📊</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">
                    This Month Income
                  </dt>
                  <dd className="text-lg font-semibold text-emerald-600">
                    ₹{stats.monthlyIncome.toFixed(2)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Expense */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl">📉</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">
                    This Month Expense
                  </dt>
                  <dd className="text-lg font-semibold text-red-600">
                    ₹{stats.monthlyExpense.toFixed(2)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Net Amount */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg font-medium text-slate-900">Net Amount</h3>
            <p
              className={`mt-2 text-3xl font-bold ${netAmount >= 0 ? 'text-emerald-600' : 'text-red-600'
                }`}
            >
              ₹{netAmount.toFixed(2)}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Total Income - Total Expense
            </p>
          </div>
        </div>

        {/* Monthly Net */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg font-medium text-slate-900">
              Monthly Net Amount
            </h3>
            <p
              className={`mt-2 text-3xl font-bold ${monthlyNet >= 0 ? 'text-emerald-600' : 'text-red-600'
                }`}
            >
              ₹{monthlyNet.toFixed(2)}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              This Month Income - This Month Expense
            </p>
          </div>
        </div>

        {/* User Count - Admin Only */}
        {user?.role === 'ADMIN' && stats.userCount !== undefined && (
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">Total Users</h3>
              <p className="mt-2 text-3xl font-bold text-blue-600">
                {stats.userCount}
              </p>
              <p className="mt-1 text-sm text-gray-500">Registered users</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
