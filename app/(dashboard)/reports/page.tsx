// Reports Page (Basic - Week 4 Phase 1)
'use client';

import { useEffect, useState } from 'react';

export default function ReportsPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="mt-1 text-sm text-gray-600">
          View detailed reports and analytics (Coming in Week 5+)
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-8 text-center">
        <div className="text-6xl mb-4">📈</div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Reports Feature
        </h2>
        <p className="text-gray-600">
          Detailed reports, charts, and export functionality will be available
          in Week 5+.
        </p>
      </div>
    </div>
  );
}
