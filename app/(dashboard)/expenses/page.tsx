// Expenses Listing Page
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '@/components/ui/Table';
import type { Expense } from '@/types';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchExpenses();
  }, [page]);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`/api/expenses?page=${page}&limit=10`);
      const data = await response.json();

      if (data.expenses) {
        setExpenses(data.expenses);
        setTotalPages(data.pagination?.totalPages || 1);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchExpenses();
      } else {
        alert('Failed to delete expense');
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('An error occurred');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading expenses...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage and track your expenses
          </p>
        </div>
        <Link href="/expenses/new">
          <Button>Add New Expense</Button>
        </Link>
      </div>

      {expenses.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-8 text-center">
          <p className="text-gray-500">No expenses found.</p>
          <Link href="/expenses/new" className="mt-4 inline-block">
            <Button>Add Your First Expense</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <Table>
              <TableHead>
                <TableHeader>Date</TableHeader>
                <TableHeader>Category</TableHeader>
                <TableHeader>Subcategory</TableHeader>
                <TableHeader>Amount</TableHeader>
                <TableHeader>Description</TableHeader>
                <TableHeader>Project</TableHeader>
                <TableHeader>Actions</TableHeader>
              </TableHead>
              <TableBody>
                {expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>
                      {new Date(expense.expenseDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{expense.category?.name || '-'}</TableCell>
                    <TableCell>{expense.subCategory?.name || '-'}</TableCell>
                    <TableCell className="font-semibold text-red-600">
                      ₹{Number(expense.amount).toFixed(2)}
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-slate-600">
                      {expense.description || '-'}
                    </TableCell>
                    <TableCell>{expense.project?.name || '-'}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Link href={`/expenses/${expense.id}/edit`}>
                          <button className="text-blue-600 hover:text-blue-800 text-sm">
                            Edit
                          </button>
                        </Link>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-700">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
