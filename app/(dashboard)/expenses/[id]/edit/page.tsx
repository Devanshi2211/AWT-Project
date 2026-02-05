// Edit Expense Page
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

interface Category {
  id: number;
  name: string;
  subCategories: { id: number; name: string }[];
}

interface Project {
  id: number;
  name: string;
}

export default function EditExpensePage() {
  const router = useRouter();
  const params = useParams();
  const expenseId = params.id as string;
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | ''>('');
  const [formData, setFormData] = useState({
    categoryId: '',
    subCategoryId: '',
    projectId: '',
    amount: '',
    description: '',
    expenseDate: '',
  });

  useEffect(() => {
    fetchCategories();
    fetchProjects();
    fetchExpense();
  }, [expenseId]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      if (data.categories) {
        setCategories(data.categories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      if (data.projects) {
        setProjects(data.projects);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const fetchExpense = async () => {
    try {
      const response = await fetch(`/api/expenses?id=${expenseId}`);
      const data = await response.json();

      if (data.expenses && data.expenses.length > 0) {
        const expense = data.expenses[0];
        setFormData({
          categoryId: expense.categoryId.toString(),
          subCategoryId: expense.subCategoryId?.toString() || '',
          projectId: expense.projectId?.toString() || '',
          amount: expense.amount.toString(),
          description: expense.description || '',
          expenseDate: new Date(expense.expenseDate).toISOString().split('T')[0],
        });
        setSelectedCategoryId(expense.categoryId);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching expense:', error);
      setIsLoading(false);
    }
  };

  const selectedCategory = categories.find(
    (cat) => cat.id === Number(selectedCategoryId)
  );
  const subCategories = selectedCategory?.subCategories || [];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const response = await fetch(`/api/expenses/${expenseId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          categoryId: Number(formData.categoryId),
          subCategoryId: formData.subCategoryId
            ? Number(formData.subCategoryId)
            : null,
          projectId: formData.projectId ? Number(formData.projectId) : null,
          amount: parseFloat(formData.amount),
          description: formData.description || null,
          expenseDate: formData.expenseDate,
        }),
      });

      if (response.ok) {
        router.push('/expenses');
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to update expense');
        setIsSaving(false);
      }
    } catch (error) {
      console.error('Error updating expense:', error);
      alert('An error occurred');
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading expense...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Expense</h1>
        <p className="mt-1 text-sm text-gray-600">Update expense record</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <Select
          label="Category"
          required
          value={formData.categoryId}
          onChange={(e) => {
            setFormData({ ...formData, categoryId: e.target.value });
            setSelectedCategoryId(e.target.value ? Number(e.target.value) : '');
            setFormData((prev) => ({ ...prev, subCategoryId: '' }));
          }}
          options={categories.map((cat) => ({
            value: cat.id,
            label: cat.name,
          }))}
        />

        {subCategories.length > 0 && (
          <Select
            label="Subcategory"
            value={formData.subCategoryId}
            onChange={(e) =>
              setFormData({ ...formData, subCategoryId: e.target.value })
            }
            options={subCategories.map((sub) => ({
              value: sub.id,
              label: sub.name,
            }))}
          />
        )}

        <Select
          label="Project"
          value={formData.projectId}
          onChange={(e) =>
            setFormData({ ...formData, projectId: e.target.value })
          }
          options={projects.map((proj) => ({
            value: proj.id,
            label: proj.name,
          }))}
        />

        <Input
          label="Amount"
          type="number"
          step="0.01"
          required
          value={formData.amount}
          onChange={(e) =>
            setFormData({ ...formData, amount: e.target.value })
          }
          placeholder="0.00"
        />

        <Input
          label="Date"
          type="date"
          required
          value={formData.expenseDate}
          onChange={(e) =>
            setFormData({ ...formData, expenseDate: e.target.value })
          }
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Expense description..."
          />
        </div>

        <div className="flex space-x-4 pt-4">
          <Button type="submit" isLoading={isSaving}>
            Update Expense
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/expenses')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
