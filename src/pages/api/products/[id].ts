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
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const productIndex = products.findIndex(p => p.id === id);

  if (req.method === 'GET') {
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(products[productIndex]);
  }

  if (req.method === 'PUT') {
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    products[productIndex] = { ...products[productIndex], ...req.body };
    return res.status(200).json(products[productIndex]);
  }

  if (req.method === 'DELETE') {
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    products.splice(productIndex, 1);
    return res.status(204).end();
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
