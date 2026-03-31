# Bayt Shop Technical Documentation

## 1) Backend Documentation
### Architecture
- Pattern: MVC-like raw PHP structure (`controllers`, `models`, `routes`, `core`)
- Data layer: MySQL via PDO prepared statements
- API style: JSON REST endpoints

### Setup
1. Import SQL: `backend/database/schema.sql`
2. Configure database credentials in `backend/src/config/database.php`
3. Start backend from `backend/public`:
   - `php -S localhost:8000`

### API Endpoints
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/cart`
- `POST /api/cart/add`
- `POST /api/cart/update`
- `POST /api/cart/remove`
- `POST /api/checkout`
- `POST /api/contact`
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/me`
- `GET /api/admin/analytics`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PUT /api/admin/products/{id}`
- `DELETE /api/admin/products/{id}`
- `GET /api/admin/orders`
- `PATCH /api/admin/orders/{id}/status`
- `GET /api/admin/messages`
- `PATCH /api/admin/messages/{id}/status`

### Database Design
- `products`: catalog items and inventory metadata
- `orders`: customer checkout records and totals
- `order_items`: line items linked to orders
- `admin_users`: admin credentials and role
- `contact_messages`: submitted support/inquiry messages

### Admin Authentication
- Login validates `admin_users` credentials.
- Backend returns an access token on successful login.
- Protected admin routes accept authenticated admin through session and Bearer token flow.
- Frontend stores token in localStorage and sends it in `Authorization` header.

## 2) Frontend Documentation
### Component Structure
- `App.jsx`: route shell
- `components/`: `Navbar`, `Footer`, `ProductCard`, `LuxuryButton`, `LoadingSkeleton`
- `pages/`: all required screens
- `components/admin/`: `AdminLayout`, `AdminProtectedRoute`
- `pages/admin/`: `AdminLoginPage`, `AdminDashboardPage`, `AdminProductsPage`, `AdminOrdersPage`, `AdminMessagesPage`

### Design System and UX
- Color palette:
  - Primary `#3F4E4F`
  - Secondary `#A27B5C`
  - Background `#DCD7C9`
- Typography:
  - Playfair Display for headings
  - Inter for body text
- UI style:
  - subtle glassmorphism and backdrop blur
  - rounded premium cards and soft elevation
  - spacious layout for luxury brand feel

### State Management
- `CartContext` holds cart items and subtotal
- localStorage persists cart key `bayt_shop_cart`
- cart actions call backend APIs and update context state
- `AdminAuthContext` handles admin login/session restore/logout and token persistence

### API Integration
- centralized in `src/api/client.js`
- fetch wrapper with status handling and JSON parsing

### Animation and Icon System
- Framer Motion is used for:
  - page transitions in `App.jsx`
  - section fade/slide reveals
  - product card and grid stagger animations
  - hover/tap micro-interactions
- Lucide React is used for:
  - cart, product actions, features, and contact information icons

## 3) Setup Guide (Step-by-Step)
1. Clone/download project.
2. Setup MySQL and run schema script.
3. Start PHP API server at `localhost:8000`.
4. Install frontend dependencies and run Vite.
5. Open frontend URL and test cart + checkout flow.

## 4) Folder Structure Explanation
- `backend/`: server and database logic
- `frontend/`: client UI and global state
- `docs/`: report and delivery assets

## 5) Challenges and Solutions
- Cart persistence in simple PHP setup:
  - solved using PHP session storage + frontend localStorage.
- Clean architecture without framework:
  - solved by strict separation of config/core/model/controller/route.
- Consistent API error handling:
  - solved with centralized JSON response patterns and status codes.
- Upgrading from basic UI to premium brand experience:
  - solved by introducing design tokens, typography hierarchy, reusable luxury components, and subtle motion patterns.

## 6) Future Improvements
- Add customer authentication and user accounts.
- Replace demo token/session hybrid with full JWT refresh-token architecture.
- Add admin audit logs and role-based permissions.
- Add payment gateway integration.
- Add unit/integration testing and CI pipeline.
