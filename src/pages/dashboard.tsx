import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import SalesChart from '@/components/SalesChart';
import { Order } from '@/types';

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    revenue: 45231,
    orders: 1234,
    products: 89,
    customers: 456,
    revenueGrowth: 12.5,
    ordersGrowth: 8.3,
  });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      fetch('/api/orders?page=1&limit=5')
        .then(res => res.json())
        .then(data => setRecentOrders(data.orders || []));
    }
  }, [user]);

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      delivered: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
    };
    return colors[status];
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Welcome back, {user.name}!
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  ${stats.revenue.toLocaleString()}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  ↑ {stats.revenueGrowth}% from last month
                </p>
              </div>
              <div className="text-2xl sm:text-3xl">💰</div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.orders.toLocaleString()}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  ↑ {stats.ordersGrowth}% from last month
                </p>
              </div>
              <div className="text-2xl sm:text-3xl">📦</div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Products</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.products}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  Active listings
                </p>
              </div>
              <div className="text-2xl sm:text-3xl">🛍️</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Customers</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.customers}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  Total registered
                </p>
              </div>
              <div className="text-2xl sm:text-3xl">👥</div>
            </div>
          </Card>
        </div>

        {/* Charts and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="lg:col-span-2">
            <SalesChart />
          </Card>

          <Card>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Conversion Rate</span>
                  <span className="font-semibold text-gray-900 dark:text-white">3.2%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '32%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Avg Order Value</span>
                  <span className="font-semibold text-gray-900 dark:text-white">$36.67</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '73%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Customer Satisfaction</span>
                  <span className="font-semibold text-gray-900 dark:text-white">94%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
              </div>

              <div className="pt-4 border-t dark:border-gray-700">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Order Status
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Pending</span>
                    <span className="font-medium text-yellow-600">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Processing</span>
                    <span className="font-medium text-blue-600">45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Shipped</span>
                    <span className="font-medium text-purple-600">67</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Delivered</span>
                    <span className="font-medium text-green-600">189</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              Recent Orders
            </h3>
            <Link 
              href="/orders"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View all
            </Link>
          </div>
          
          {recentOrders.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">No recent orders</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b dark:border-gray-700">
                  <tr className="text-left">
                    <th className="pb-3 font-semibold text-gray-900 dark:text-white">Order ID</th>
                    <th className="pb-3 font-semibold text-gray-900 dark:text-white hidden sm:table-cell">Customer</th>
                    <th className="pb-3 font-semibold text-gray-900 dark:text-white">Status</th>
                    <th className="pb-3 font-semibold text-gray-900 dark:text-white text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-gray-700">
                  {recentOrders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="py-3 text-gray-900 dark:text-white">#{order.id}</td>
                      <td className="py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">
                        {order.customerName}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 text-right font-medium text-gray-900 dark:text-white">
                        ${order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}
