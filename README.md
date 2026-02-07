# Shopping Cart — Full Stack Web Application

A full-stack e-commerce shopping cart with **Node.js + Express + MongoDB** backend and **React (Vite) + Tailwind CSS** frontend. Single-device session management (one token per user).

## Features

- **User**: Sign up, login, logout. Single-device login (cannot login on another device while logged in).
- **Items**: List and add items to cart (click item or "Add to cart").
- **Cart**: One cart per user; add items via POST /carts (protected).
- **Orders**: Checkout converts current cart to an order; Order History shows placed orders.
- **UI**: Login, Signup, Item grid, Checkout, Cart toast, Order History toast, toasts for success/errors.

## Tech Stack

| Layer    | Stack |
|----------|--------|
| Backend  | Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, CORS |
| Frontend | React 18, Vite, Tailwind CSS, Lucide React, Axios, react-hot-toast, react-router-dom |

## Prerequisites

- **Node.js** 18+
- **MongoDB** running locally (e.g. `mongodb://localhost:27017`) or set `MONGODB_URI` in backend `.env`

## Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # edit .env if needed (PORT, MONGODB_URI, JWT_SECRET)
npm run seed           # optional: seed sample items
npm run dev
```

Server runs at **http://localhost:5000**.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:3000**. API requests are proxied from `/api` to `http://localhost:5000`.

### 3. Use the app

1. Open **http://localhost:3000**.
2. **Sign up** (or use existing account) → **Sign in**.
3. On **Items** screen: click an item or "Add to cart" to add to cart.
4. **Cart** button → toast with cart items (cart_id, item_id).
5. **Order History** → toast with order IDs.
6. **Checkout** → converts cart to order and shows "Order successful" toast.

## API Endpoints

| Method | Endpoint         | Description                    | Auth   |
|--------|------------------|--------------------------------|--------|
| POST   | /users           | Create user                    | No     |
| GET    | /users           | List users                     | No     |
| POST   | /users/login     | Login (returns token)          | No     |
| POST   | /users/logout    | Logout (clear token in DB)     | Yes    |
| GET    | /items           | List items                     | No     |
| POST   | /items           | Create item                    | No     |
| GET    | /carts           | List current user's carts      | Yes    |
| POST   | /carts           | Add items to cart (body: `{ itemIds: [...] }`) | Yes |
| GET    | /orders          | List current user's orders     | Yes    |
| POST   | /orders          | Create order from current cart (body: `{ cartId }` optional) | Yes |

Protected routes send header: `Authorization: Bearer <token>`.

## Single-Device Session

- On login, the JWT is stored in the **User** document (`token` field).
- If the user is already logged in (token exists), a new login returns **403** with message *"User is already logged in on another device."* — frontend shows: *"You cannot login on another device."*
- On logout, the token is cleared in the DB so the user can log in again.

## Project Structure

```
cart/
├── backend/
│   ├── models/       User, Item, Cart, Order
│   ├── middleware/   auth.js (JWT + DB token check)
│   ├── routes/       user, item, cart, order
│   ├── scripts/      seed.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/  Login, Signup, Navbar, ItemList
│   │   ├── api.js       Axios + token
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── tailwind.config.js
└── README.md
```

## License

MIT
