import type { NextApiRequest, NextApiResponse } from 'next';
import { Product } from '@/types';

let products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 199.99,
    stock: 45,
    category: 'Electronics',
    imageUrl: '/placeholder-product.jpg',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracking smartwatch with heart rate monitor',
    price: 299.99,
    stock: 30,
    category: 'Electronics',
    imageUrl: '/placeholder-product.jpg',
    createdAt: new Date().toISOString(),
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { page = '1', limit = '10' } = req.query;
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);

  if (req.method === 'GET') {
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;
    const paginatedProducts = products.slice(start, end);

    return res.status(200).json({
      products: paginatedProducts,
      total: products.length,
      page: pageNum,
      totalPages: Math.ceil(products.length / limitNum),
    });
  }

  if (req.method === 'POST') {
    const newProduct: Product = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
    };
    products.push(newProduct);
    return res.status(201).json(newProduct);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
