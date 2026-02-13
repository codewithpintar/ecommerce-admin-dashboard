import { User, UserRole } from '@/types';

const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@devpintar.com', name: 'Admin User', role: 'admin' },
  { id: '2', email: 'manager@devpintar.com', name: 'Manager User', role: 'manager' },
  { id: '3', email: 'user@devpintar.com', name: 'Viewer User', role: 'viewer' },
];

export const authenticate = (email: string, password: string): User | null => {
  // Mock authentication - in production, use proper auth
  const user = MOCK_USERS.find(u => u.email === email);
  return password === 'demo123' ? user || null : null;
};

export const hasPermission = (userRole: UserRole, requiredRole: UserRole): boolean => {
  const roleHierarchy: Record<UserRole, number> = {
    admin: 3,
    manager: 2,
    viewer: 1,
  };
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
};
