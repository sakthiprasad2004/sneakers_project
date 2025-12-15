# SneakPeek – Sneaker & Streetwear Store

Premium-quality, minimal MERN stack storefront with live drop countdowns.

## Stack
- Frontend: React (Vite), Tailwind CSS, React Router, Axios
- Backend: Node.js, Express, MongoDB/Mongoose, JWT auth

## Quick start

### Backend
1. `cd backend`
2. `cp .env.example .env` and adjust values (MongoDB URI, JWT secret).
3. `npm install`
4. Seed products (optional, requires admin token or run script):
   - `npm run seed`
5. `npm run dev`

### Frontend
1. `cd frontend`
2. `cp .env.example .env` (adjust API URL if needed)
3. `npm install`
4. `npm run dev`

Visit the frontend at http://localhost:5173.

## Features
- Apple-like, minimal UI with soft shadows and clean typography
- Hero + featured drops, products list, product detail, cart, auth
- Live drop countdown badges with clear states
- JWT authentication, protected cart/orders, admin product CRUD endpoints
- Seed data for sneakers and streetwear

## API overview
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — login
- `GET /api/products` — list products
- `GET /api/products/:id` — product detail
- `POST /api/products` — create (admin)
- `PUT /api/products/:id` — update (admin)
- `DELETE /api/products/:id` — delete (admin)
- `GET/POST/DELETE /api/cart` — read/add/clear cart (auth)
- `DELETE /api/cart/:productId` — remove item (auth)
- `POST /api/orders` — place order (auth)
- `GET /api/orders/mine` — user orders (auth)
- `GET /api/orders` — all orders (admin)

## Admin note
Create an admin user directly in the database (set `role: 'admin'`) to manage products and seeding.
