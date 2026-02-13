import type { NextApiRequest, NextApiResponse } from 'next';
import { authenticate } from '@/lib/auth';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password } = req.body;

  const user = authenticate(email, password);

  if (user) {
    return res.status(200).json(user);
  }

  return res.status(401).json({ message: 'Invalid credentials' });
}
