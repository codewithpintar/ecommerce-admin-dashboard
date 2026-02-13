# E-commerce Admin Dashboard

A modern, feature-rich admin dashboard for managing e-commerce operations built with Next.js, React, and TypeScript.

## Features

- **Role-based Authentication** - Admin, Manager, and Viewer roles with different permissions
- **Product Management** - Full CRUD operations for products with pagination
- **Order Management** - View and track orders with status indicators
- **Sales Analytics** - Interactive charts showing revenue and order trends
- **Dark/Light Mode** - Theme toggle with persistent preferences
- **Lazy Loading & Pagination** - Optimized performance with paginated data
- **Responsive Design** - Works seamlessly on desktop and mobile

## Tech Stack

- Next.js 16.1.6 (Pages Router)
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4
- React Compiler enabled

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

- **Admin**: admin@example.com / demo123
- **Manager**: manager@example.com / demo123
- **Viewer**: viewer@example.com / demo123

## Project Structure

```
src/
├── components/       # Reusable UI components
├── contexts/         # React contexts (Auth, Theme)
├── lib/             # Utility functions
├── pages/           # Next.js pages and API routes
│   ├── api/        # API endpoints
│   ├── dashboard.tsx
│   ├── products.tsx
│   ├── orders.tsx
│   ├── analytics.tsx
│   └── login.tsx
├── styles/          # Global styles
└── types/           # TypeScript type definitions
```

## API Routes

- `POST /api/auth/login` - User authentication
- `GET /api/products` - List products (paginated)
- `POST /api/products` - Create product
- `GET /api/products/[id]` - Get product by ID
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product
- `GET /api/orders` - List orders (paginated)
- `GET /api/analytics/sales` - Get sales data

## Role Permissions

- **Admin**: Full access to all features
- **Manager**: Can view and edit products, orders, and analytics
- **Viewer**: Read-only access to dashboard and orders

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```
