# Bayt Shop Complete Technical Documentation

## 1. Project Overview

### 1.1 Project Description
Bayt Shop is a luxury furniture e-commerce platform built with a React frontend, raw PHP REST backend, and MySQL database. The system supports customer shopping workflows and an admin dashboard for catalog and operations management.

### 1.2 Core Features
- Product catalog browsing and product detail viewing
- Session-based cart operations (add/update/remove)
- Checkout and order creation (`orders`, `order_items`)
- Post-checkout thank-you page
- Contact form submission and admin inbox management
- Admin authentication and protected admin operations
- Admin analytics and management panels for products and orders

### 1.3 Main Actors
- **Customer**: browses products, uses cart, checks out, submits contact messages
- **Admin**: authenticates, views analytics, manages products/orders/messages

## 2. System Architecture

### 2.1 High-Level Architecture
- **Frontend**: React + Vite + Tailwind + Framer Motion
- **Backend**: Raw PHP routing/controllers/models (MVC-like)
- **Database**: MySQL
- **Data exchange**: JSON REST APIs

### 2.2 Backend Structure
- `backend/index.php`: request bootstrap, CORS/session handling
- `backend/src/routes/api.php`: endpoint routing
- `backend/src/controllers/`: request handlers
- `backend/src/models/`: data-access layer using PDO
- `backend/src/core/`: shared request/response/auth guard helpers
- `backend/database/schema.sql`: schema + seed data

### 2.3 Frontend Structure
- `frontend/src/App.jsx`: route tree and page transitions
- `frontend/src/context/CartContext.jsx`: global cart state and sync
- `frontend/src/context/AdminAuthContext.jsx`: admin auth state/session restore
- `frontend/src/api/client.js`: centralized API client
- `frontend/src/pages/`: customer and admin pages
- `frontend/src/components/`: reusable UI and admin layout components

## 3. Use Case Diagram

![Use Case Diagram](diagrams/use-case.svg)

## 4. Activity Diagram (Checkout Flow)

![Activity Diagram](diagrams/activity-checkout.svg)

## 5. Sequence Diagram (Admin Login and Protected Request)

![Sequence Diagram](diagrams/sequence-admin-login.svg)

## 6. Backend Documentation

### 6.1 Backend Patterns and Logic
- Routing in `api.php` dispatches to controller methods based on method + path
- Controllers validate inputs, invoke models, and return JSON responses
- Models encapsulate SQL and persistence via PDO
- Admin endpoints are protected by `AdminGuard` (session or Bearer token)

### 6.2 API Endpoints

| Method | Endpoint | Description | Request Body | Response |
|---|---|---|---|---|
| GET | `/api/products` | Get all products | None | `success`, `data[]` |
| GET | `/api/products/{id}` | Get product by ID | None | `success`, `data` or 404 |
| GET | `/api/cart` | Get current session cart | None | `success`, `data[]` |
| POST | `/api/cart/add` | Add item to cart | `id,name,price,image_url?,quantity?` | `success`, updated `data[]` |
| POST | `/api/cart/update` | Update cart quantity | `id,quantity` | `success`, updated `data[]` |
| POST | `/api/cart/remove` | Remove cart item | `id` | `success`, updated `data[]` |
| POST | `/api/checkout` | Create order from cart payload | `customer{...}, items[]` | `success`, `order_id`, totals |
| POST | `/api/contact` | Submit contact message | `name,email,phone?,message` | `success`, inserted `id` |
| POST | `/api/admin/login` | Admin login | `email,password` | `success`, admin profile + token |
| POST | `/api/admin/logout` | Admin logout | None | `success` |
| GET | `/api/admin/me` | Get current admin profile | None (auth required) | `success`, admin profile |
| GET | `/api/admin/analytics` | Dashboard KPIs | None (auth required) | `success`, KPI payload |
| GET | `/api/admin/products` | List products (admin) | None (auth required) | `success`, `data[]` |
| POST | `/api/admin/products` | Create product | product payload | `success`, new `id` |
| PUT | `/api/admin/products/{id}` | Update product | product payload | `success` |
| DELETE | `/api/admin/products/{id}` | Delete product | None | `success` |
| GET | `/api/admin/orders` | List orders | None (auth required) | `success`, `data[]` |
| PATCH | `/api/admin/orders/{id}/status` | Update order status | `status` | `success` |
| GET | `/api/admin/messages` | List contact messages | None (auth required) | `success`, `data[]` |
| PATCH | `/api/admin/messages/{id}/status` | Update message status | `status` | `success` |

### 6.3 Database Design and ERD

Entities in implementation:
- `products`
- `orders`
- `order_items`
- `admin_users`
- `contact_messages`

![ERD](diagrams/erd.svg)

### 6.4 Backend Class Structure

![Class Diagram](diagrams/class-diagram.svg)

## 7. Frontend Documentation

### 7.1 Component Hierarchy (Condensed)
- `main.jsx`
  - `BrowserRouter`
    - `AdminAuthProvider`
      - `CartProvider`
        - `App`
          - Public pages: Home, Products, Product Details, Cart, Checkout, Thank You, About, Contact
          - Admin pages: Admin Login, Admin Dashboard, Admin Products, Admin Orders, Admin Messages
          - Layout: `Navbar`, `Footer`, `AdminLayout` (protected subtree)

### 7.2 State Management
- **CartContext**
  - stores cart in localStorage (`bayt_shop_cart`)
  - synchronizes cart via API (`/api/cart/*`)
  - exposes `addToCart`, `updateQuantity`, `removeFromCart`, `subtotal`
- **AdminAuthContext**
  - login/logout/session restore
  - stores token in localStorage (`token`)
  - calls `/api/admin/me` on startup

### 7.3 API Integration
- Implemented in `frontend/src/api/client.js`
- Shared request wrapper handles:
  - base API URL
  - JSON serialization/deserialization
  - `Authorization: Bearer <token>` when available
  - cart session header (`X-Cart-Id`) for non-admin requests
  - unified error propagation

### 7.4 Design System
- **Colors**:
  - Primary `#3F4E4F`
  - Secondary `#A27B5C`
  - Background `#DCD7C9`
  - Ivory `#F7F4EE`
- **Typography**:
  - Display: Playfair Display
  - Body: Inter
- **Visual style**:
  - glass panels, premium shadows, rounded luxury spacing
  - motion transitions with Framer Motion

## 8. Additional Notes for Pandoc Export

- This file is Pandoc-compatible Markdown.
- Diagram image links use relative paths under `docs/diagrams/*.svg`.
- Export examples:
  - `pandoc COMPLETE_PROJECT_DOCUMENTATION.md -o COMPLETE_PROJECT_DOCUMENTATION.docx`
  - `pandoc COMPLETE_PROJECT_DOCUMENTATION.md -o COMPLETE_PROJECT_DOCUMENTATION.html`
  - `pandoc COMPLETE_PROJECT_DOCUMENTATION.md -o COMPLETE_PROJECT_DOCUMENTATION.pdf`

## 9. Assumptions
- Cart persistence is session-based and not represented as a dedicated DB table.
- Admin token implementation is custom signed token logic, not external JWT library.
- Diagrams are intentionally concise to keep documentation readable and presentation-ready.
