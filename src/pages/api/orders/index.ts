import type { NextApiRequest, NextApiResponse } from 'next';
import { Order } from '@/types';

const orders: Order[] = [
  {
    id: '1',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    total: 199.99,
    status: 'delivered',
    items: [{ productId: '1', productName: 'Wireless Headphones', quantity: 1, price: 199.99 }],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '2',
    customerName: 'Jane Smith',
    customerEmail: 'jane@example.com',
    total: 299.99,
    status: 'processing',
    items: [{ productId: '2', productName: 'Smart Watch', quantity: 1, price: 299.99 }],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { page = '1', limit = '10' } = req.query;
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);

  if (req.method === 'GET') {
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;
    const paginatedOrders = orders.slice(start, end);

    return res.status(200).json({
      orders: paginatedOrders,
      total: orders.length,
      page: pageNum,
      totalPages: Math.ceil(orders.length / limitNum),
    });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
