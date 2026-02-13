import { useEffect, useState } from 'react';
import { SalesData } from '@/types';

export default function SalesChart() {
  const [data, setData] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics/sales')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading...</div>;
  }

  const maxRevenue = Math.max(...data.map(d => d.revenue));

  return (
    <div className="space-y-4">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
        Sales Overview (Last 30 Days)
      </h3>
      <div className="flex items-end gap-0.5 sm:gap-1 h-48 sm:h-64 overflow-x-auto">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex-1 min-w-[8px] sm:min-w-[12px] bg-blue-500 dark:bg-blue-600 rounded-t hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors relative group"
            style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
          >
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
              ${item.revenue.toFixed(0)} | {item.orders} orders
              <br />
              {item.date}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400">
        <span>{data[0]?.date}</span>
        <span className="hidden sm:inline">30 Days</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  );
}
