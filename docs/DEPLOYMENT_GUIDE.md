# Bayt Shop Deployment Guide

## Backend Deployment (InfinityFree)
1. Create an InfinityFree account and a new hosting account.
2. Create a MySQL database from the hosting control panel.
3. Import `backend/database/schema.sql` using phpMyAdmin.
4. Upload backend files to `htdocs`:
   - place backend content so `public/index.php` is web-accessible.
5. Update DB credentials in `src/config/database.php` to hosted values.
6. Test endpoint:
   - `https://your-domain.epizy.com/api/products`

## Frontend Deployment (Vercel or Netlify)
1. Push repository to GitHub.
2. Import project in Vercel/Netlify.
3. Set build settings:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add environment variable:
   - `VITE_API_BASE_URL=https://your-backend-domain/api-base`
5. Deploy and test complete flow.

## Post-Deployment Checklist
- Products API returns data.
- Cart actions work in browser.
- Checkout creates order records.
- Thank-you page renders after checkout.
- Contact form submits data to `contact_messages`.
- Admin login works and protected admin endpoints return authorized responses.
- Responsive layout is consistent on mobile and desktop.

## Admin Access Verification
- Seeded admin account:
  - Email: `admin@baytshop.com`
  - Password: `admin123`
- Test admin endpoints after login:
  - `/api/admin/me`
  - `/api/admin/analytics`
  - `/api/admin/products`
