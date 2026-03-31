# Bayt Shop Backend (Raw PHP API)

## Architecture
- `public/` entrypoint and HTTP headers
- `src/routes/` manual router for API endpoints
- `src/controllers/` request handlers
- `src/models/` PDO data access
- `src/config/` database connection config
- `src/core/` request/response helpers
- `database/schema.sql` schema + seed data

## Setup
1. Create database tables and seed data:
   - Run `backend/database/schema.sql` in MySQL.
2. Update DB credentials in `src/config/database.php`.
3. Start PHP server from `backend/public`:
   - `php -S localhost:8000`

## API Endpoints
### Products
- `GET /api/products`
- `GET /api/products/{id}`

### Cart
- `GET /api/cart`
- `POST /api/cart/add`
- `POST /api/cart/update`
- `POST /api/cart/remove`

### Checkout
- `POST /api/checkout`

### Contact
- `POST /api/contact`

### Admin Auth
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/me`

### Admin Dashboard
- `GET /api/admin/analytics`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PUT /api/admin/products/{id}`
- `DELETE /api/admin/products/{id}`
- `GET /api/admin/orders`
- `PATCH /api/admin/orders/{id}/status`
- `GET /api/admin/messages`
- `PATCH /api/admin/messages/{id}/status`

## Admin Seed Account
- Email: `admin@baytshop.com`
- Password: `admin123`
- Added in `database/schema.sql` as initial demo admin.

## Notes
- JSON-only responses
- Prepared statements via PDO
- Basic validation + HTTP status codes
- CORS enabled for frontend integration
- Admin auth supports session and Bearer token usage for protected endpoints.
