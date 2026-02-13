import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/contexts/AuthContext';
import { hasPermission } from '@/lib/auth';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import SalesChart from '@/components/SalesChart';

export default function Analytics() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || !hasPermission(user.role, 'manager'))) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Card>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Revenue Metrics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Today</span>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">$2,345</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">This Week</span>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">$15,678</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">$67,890</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Order Statistics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Pending</span>
                <span className="text-sm sm:text-base font-semibold text-yellow-600">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Processing</span>
                <span className="text-sm sm:text-base font-semibold text-blue-600">45</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Delivered</span>
                <span className="text-sm sm:text-base font-semibold text-green-600">189</span>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <SalesChart />
        </Card>
      </div>
    </Layout>
  );
}
