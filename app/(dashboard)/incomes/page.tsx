// Incomes Listing Page
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '@/components/ui/Table';

interface Income {
  id: number;
  amount: number;
  description: string | null;
  incomeDate: Date;
  project?: { id: number; name: string } | null;
  people?: { id: number; name: string } | null;
}

export default function IncomesPage() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchIncomes();
  }, [page]);

  const fetchIncomes = async () => {
    try {
      const response = await fetch(`/api/incomes?page=${page}&limit=10`);
      const data = await response.json();

      if (data.incomes) {
        setIncomes(data.incomes);
        setTotalPages(data.pagination?.totalPages || 1);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching incomes:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading incomes...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Incomes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage and track your incomes
          </p>
        </div>
        <Link href="/incomes/new">
          <Button>Add New Income</Button>
        </Link>
      </div>

      {incomes.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-8 text-center">
          <p className="text-gray-500">No incomes found.</p>
          <Link href="/incomes/new" className="mt-4 inline-block">
            <Button>Add Your First Income</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <Table>
              <TableHead>
                <TableHeader>Date</TableHeader>
                <TableHeader>Amount</TableHeader>
                <TableHeader>Description</TableHeader>
                <TableHeader>Project</TableHeader>
                <TableHeader>People</TableHeader>
              </TableHead>
              <TableBody>
                {incomes.map((income) => (
                  <TableRow key={income.id}>
                    <TableCell>
                      {new Date(income.incomeDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-semibold text-emerald-600">
                      ₹{Number(income.amount).toFixed(2)}
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-slate-600">
                      {income.description || '-'}
                    </TableCell>
                    <TableCell>{income.project?.name || '-'}</TableCell>
                    <TableCell>{income.people?.name || '-'}</TableCell>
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
