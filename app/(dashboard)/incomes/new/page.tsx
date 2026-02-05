// Add New Income Page
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

interface Project {
  id: number;
  name: string;
}

export default function NewIncomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [formData, setFormData] = useState({
    projectId: '',
    amount: '',
    description: '',
    incomeDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchProjects();
  }, []);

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/incomes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: formData.projectId ? Number(formData.projectId) : null,
          amount: parseFloat(formData.amount),
          description: formData.description || null,
          incomeDate: formData.incomeDate,
        }),
      });

      if (response.ok) {
        router.push('/incomes');
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to create income');
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error creating income:', error);
      alert('An error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add New Income</h1>
        <p className="mt-1 text-sm text-gray-600">Create a new income record</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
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
          value={formData.incomeDate}
          onChange={(e) =>
            setFormData({ ...formData, incomeDate: e.target.value })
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
            placeholder="Income description..."
          />
        </div>

        <div className="flex space-x-4 pt-4">
          <Button type="submit" isLoading={isLoading}>
            Create Income
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/incomes')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
