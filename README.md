<div align="center">
  <img src="logo-big-off-removebg-preview.png" alt="Bayt Shop Logo" width="250" height="auto">
</div>

# Bayt Shop - Luxury Furniture E-Commerce Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)

A full-stack luxury furniture e-commerce platform with an intuitive customer interface and powerful admin dashboard. Built with React, raw PHP, and MySQL.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

## 🎯 Overview

**Bayt Shop** is a modern e-commerce platform designed for luxury furniture retailers. The platform provides customers with a seamless shopping experience including product browsing, cart management, and secure checkout. Administrators have access to a comprehensive dashboard for managing products, orders, customer messages, and business analytics.

### Core Capabilities

- **Customer Features**: Browse products, manage shopping cart, complete checkout, submit inquiries
- **Admin Features**: Product management, order tracking, analytics dashboard, customer message inbox
- **Security**: Session-based authentication, Bearer token support, protected admin routes
- **Performance**: Optimized React frontend with Vite, efficient PHP backend with PDO

## ✨ Features

### Customer Features
✅ Product catalog with detailed product pages  
✅ Search and browse luxury furniture  
✅ Session-based shopping cart  
✅ Add/update/remove items from cart  
✅ Complete checkout with order confirmation  
✅ Order summary and thank-you page  
✅ Contact form for inquiries  
✅ Responsive mobile-friendly design  
✅ Smooth animations and transitions  

### Admin Features
✅ Secure admin authentication  
✅ Dashboard with KPI analytics  
✅ Complete product management (Create, Read, Update, Delete)  
✅ Order management and status tracking  
✅ Customer message inbox  
✅ Message status management  
✅ Admin session management  

## 🛠️ Tech Stack

### Frontend
- **React** 18.3.1 - UI library
- **Vite** 5.4.20 - Build tool and dev server
- **React Router** 6.30.1 - Client-side routing
- **Tailwind CSS** 3.4.18 - Utility-first CSS framework
- **Framer Motion** 11.18.2 - Animation library
- **Lucide React** 0.469.0 - Icon library

### Backend
- **PHP** 8.x+ - Server-side language
- **MySQL** 5.7+ - Database
- **PDO** - Database abstraction layer
- **REST API** - JSON-based API architecture

### Development Tools
- **Node.js** 16+ - JavaScript runtime
- **npm** - Package manager
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📂 Project Structure

```
bayt-shop/
├── backend/                          # PHP REST API
│   ├── public/
│   │   └── index.php                # API entry point
│   ├── src/
│   │   ├── config/
│   │   │   └── database.php         # Database connection config
│   │   ├── controllers/             # Request handlers
│   │   │   ├── AdminAuthController.php
│   │   │   ├── AdminController.php
│   │   │   ├── CartController.php
│   │   │   ├── CheckoutController.php
│   │   │   ├── ContactController.php
│   │   │   └── ProductController.php
│   │   ├── core/                    # Shared utilities
│   │   │   ├── AdminGuard.php      # Authentication middleware
│   │   │   ├── Request.php
│   │   │   └── Response.php
│   │   ├── models/                  # Data access layer
│   │   │   ├── AdminOrder.php
│   │   │   ├── AdminProduct.php
│   │   │   ├── AdminUser.php
│   │   │   ├── ContactMessage.php
│   │   │   ├── Order.php
│   │   │   └── Product.php
│   │   └── routes/
│   │       └── api.php              # Route definitions
│   └── database/
│       └── schema.sql               # Database schema and seed data
├── frontend/                         # React SPA
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js            # API client
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── LuxuryButton.jsx
│   │   │   ├── LoadingSkeleton.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLayout.jsx
│   │   │       └── AdminProtectedRoute.jsx
│   │   ├── context/                 # Global state
│   │   │   ├── CartContext.jsx
│   │   │   └── AdminAuthContext.jsx
│   │   ├── pages/                   # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── ThankYouPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLoginPage.jsx
│   │   │       ├── AdminDashboardPage.jsx
│   │   │       ├── AdminProductsPage.jsx
│   │   │       ├── AdminOrdersPage.jsx
│   │   │       └── AdminMessagesPage.jsx
│   │   ├── App.jsx                  # Root component and routing
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── docs/                             # Project documentation
│   ├── COMPLETE_PROJECT_DOCUMENTATION.md
│   ├── TECHNICAL_DOCUMENTATION.md
│   └── DEPLOYMENT_GUIDE.md
└── README.md

```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **PHP** (v8.0 or higher)
- **MySQL** (v5.7 or higher)
- **Git** (for version control)

### Verify Installation

```bash
# Check Node.js and npm
node --version
npm --version

# Check PHP
php --version

# Check MySQL
mysql --version
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bayt-shop.git
cd bayt-shop
```

### 2. Set Up Database

#### Option A: Using MySQL CLI

```bash
mysql -u root -p
mysql> CREATE DATABASE bayt_shop;
mysql> USE bayt_shop;
mysql> SOURCE backend/database/schema.sql;
```

#### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Create a new database named `bayt_shop`
3. Open the SQL Editor
4. Load and execute `backend/database/schema.sql`

### 3. Backend Setup

```bash
cd backend

# Update database configuration
# Edit src/config/database.php with your MySQL credentials
nano src/config/database.php
```

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment configuration (optional)
echo "VITE_API_BASE_URL=http://localhost:8000" > .env
```

## ⚙️ Configuration

### Backend Configuration

Edit `backend/src/config/database.php`:

```php
$host = 'localhost';
$db = 'bayt_shop';
$user = 'root';          // Your MySQL username
$password = '';          // Your MySQL password
$port = 3306;
```

### Frontend Configuration

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## ▶️ Running the Application

### Start the Backend Server

```bash
cd backend/public
php -S localhost:8000
```

The API will be available at `http://localhost:8000`

### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will typically be available at `http://localhost:5173`

### Access the Application

- **Customer Site**: http://localhost:5173
- **Admin Login**: http://localhost:5173/admin/login
- **API Documentation**: See [API Documentation](#api-documentation) section

## 📡 API Documentation

### Base URL
```
http://localhost:8000/api
```

### Authentication
Admin endpoints require authentication via:
- Session cookie (from login)
- Bearer token in `Authorization` header

### Product Endpoints

#### Get All Products
```http
GET /api/products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Luxury Sofa",
      "price": 1200,
      "description": "...",
      "image_url": "...",
      "category": "sofas",
      "created_at": "2024-01-01 10:00:00"
    }
  ]
}
```

#### Get Product by ID
```http
GET /api/products/{id}
```

### Cart Endpoints

#### Get Cart
```http
GET /api/cart
```

#### Add to Cart
```http
POST /api/cart/add
Content-Type: application/json

{
  "id": 1,
  "name": "Luxury Sofa",
  "price": 1200,
  "image_url": "...",
  "quantity": 1
}
```

#### Update Cart Item
```http
POST /api/cart/update
Content-Type: application/json

{
  "id": 1,
  "quantity": 2
}
```

#### Remove from Cart
```http
POST /api/cart/remove
Content-Type: application/json

{
  "id": 1
}
```

### Checkout Endpoints

#### Create Order
```http
POST /api/checkout
Content-Type: application/json

{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123456789",
    "address": "123 Main St"
  },
  "items": [
    {
      "id": 1,
      "name": "Luxury Sofa",
      "price": 1200,
      "quantity": 1
    }
  ]
}
```

### Contact Endpoints

#### Submit Contact Message
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123456789",
  "message": "I'm interested in your products..."
}
```

### Admin Endpoints

#### Admin Login
```http
POST /api/admin/login
Content-Type: application/json

{
  "email": "admin@baytshop.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "admin": {
    "id": 1,
    "email": "admin@baytshop.com",
    "name": "Admin User"
  }
}
```

#### Get Current Admin Profile
```http
GET /api/admin/me
Authorization: Bearer {token}
```

#### Dashboard Analytics
```http
GET /api/admin/analytics
Authorization: Bearer {token}
```

#### Product Management
```http
# List products (admin)
GET /api/admin/products
Authorization: Bearer {token}

# Create product
POST /api/admin/products
Authorization: Bearer {token}
Content-Type: application/json

# Update product
PUT /api/admin/products/{id}
Authorization: Bearer {token}

# Delete product
DELETE /api/admin/products/{id}
Authorization: Bearer {token}
```

#### Order Management
```http
# List orders
GET /api/admin/orders
Authorization: Bearer {token}

# Update order status
PATCH /api/admin/orders/{id}/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "processing"
}
```

#### Message Management
```http
# Get all messages
GET /api/admin/messages
Authorization: Bearer {token}

# Update message status
PATCH /api/admin/messages/{id}/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "read"
}
```

For detailed API documentation, see [COMPLETE_PROJECT_DOCUMENTATION.md](docs/COMPLETE_PROJECT_DOCUMENTATION.md).

## 🗄️ Database Schema

### Tables

**products**
```sql
- id (PRIMARY KEY)
- name
- price
- description
- image_url
- category
- created_at
```

**orders**
```sql
- id (PRIMARY KEY)
- customer_name
- customer_email
- customer_phone
- customer_address
- total_amount
- status
- created_at
```

**order_items**
```sql
- id (PRIMARY KEY)
- order_id (FOREIGN KEY)
- product_id
- quantity
- price
```

**admin_users**
```sql
- id (PRIMARY KEY)
- email (UNIQUE)
- password (hashed)
- name
- created_at
```

**contact_messages**
```sql
- id (PRIMARY KEY)
- name
- email
- phone
- message
- status
- created_at
```

For the complete schema with seed data, see [backend/database/schema.sql](backend/database/schema.sql).

## 🎨 Design System

### Color Palette
- **Primary**: `#3F4E4F` (Dark Teal)
- **Secondary**: `#A27B5C` (Warm Brown)
- **Background**: `#DCD7C9` (Cream)
- **Accent**: Gold and White

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (body text)

### Visual Language
- Glassmorphism surfaces
- Subtle shadows and elevation
- Generous spacing
- Premium rounded cards
- Smooth transitions and animations

## 📦 Build & Production

### Frontend Build

```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/dist/`.

### Frontend Preview

```bash
npm run preview
```

### Production Deployment

See [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

## 🔐 Security Features

- **Password Hashing**: Admin passwords are hashed using PHP's `password_hash()`
- **SQL Injection Prevention**: PDO prepared statements
- **CSRF Protection**: Session-based tokens
- **CORS**: Configured for safe cross-origin requests
- **Admin Guard**: Middleware for protected routes
- **Bearer Token**: Optional JWT-style token support

## 🐛 Troubleshooting

### Backend Issues

**Issue**: PHP server won't start
```bash
# Check PHP installation
php --version

# Try with explicit configuration
php -S localhost:8000 -c /path/to/php.ini
```

**Issue**: Database connection error
- Verify MySQL is running: `mysql -u root -p`
- Check credentials in `backend/src/config/database.php`
- Ensure database `bayt_shop` exists

### Frontend Issues

**Issue**: Port 5173 already in use
```bash
# Run on different port
npm run dev -- --port 3000
```

**Issue**: API calls failing
- Check backend is running on `localhost:8000`
- Verify `VITE_API_BASE_URL` in `.env`
- Check browser console for CORS errors

## 📚 Additional Documentation

- [Complete Project Documentation](docs/COMPLETE_PROJECT_DOCUMENTATION.md) - Comprehensive technical details
- [Technical Documentation](docs/TECHNICAL_DOCUMENTATION.md) - Architecture and setup guide
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) - Production deployment instructions
- [Backend README](backend/README.md) - Backend-specific documentation
- [Frontend README](frontend/README.md) - Frontend-specific documentation

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Follow PSR-12 for PHP code
- Use ES6+ for JavaScript
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components focused and reusable

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email: support@baytshop.com

Or create an issue in the repository:
- [Bug Reports](../../issues/new?template=bug_report.md)
- [Feature Requests](../../issues/new?template=feature_request.md)

## 👥 Author

**Development Team**  
- Project: Bayt Shop - Luxury Furniture E-Commerce Platform
- Year: 2024-2026

## 🙏 Acknowledgments

- React community for amazing tools and libraries
- PHP PDO for secure database abstraction
- Tailwind CSS for utility-first styling
- Framer Motion for smooth animations
- All contributors and users

---

**Made with ❤️ for luxury furniture enthusiasts**
