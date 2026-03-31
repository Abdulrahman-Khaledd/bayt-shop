# Bayt Shop Frontend (React + Tailwind + Framer Motion)

## Structure
- `src/pages/` route-level pages
- `src/components/` reusable UI components
- `src/context/CartContext.jsx` global cart state
- `src/context/AdminAuthContext.jsx` admin auth state
- `src/api/client.js` backend API integration
- `src/components/LuxuryButton.jsx` premium reusable button
- `src/components/LoadingSkeleton.jsx` reusable loading skeleton
- `src/components/admin/` admin layout + route protection
- `src/pages/admin/` admin screens

## Setup
1. In `frontend/`, install dependencies:
   - `npm install`
2. Optional API URL:
   - Create `.env` with `VITE_API_BASE_URL=http://localhost:8000`
3. Start dev server:
   - `npm run dev`

## UI/UX Design System
- Brand palette:
  - Primary `#3F4E4F`
  - Secondary `#A27B5C`
  - Background `#DCD7C9`
- Typography:
  - Display: Playfair Display
  - Body: Inter
- Visual language:
  - glassmorphism surfaces (`glass-panel`)
  - soft premium shadows (`shadow-premium`, `shadow-float`)
  - generous spacing and strong visual hierarchy

## Features
- Sticky glass navbar with logo and cart badge icon
- Home hero + featured products with staggered animation
- Product listing + product details with premium card interactions
- Cart add/update/remove
- Checkout form with API order submission
- Thank-you page after successful checkout
- Loading skeletons and error states
- Smooth page transitions and section animations
- Responsive modern luxury UI

## Admin Features
- Admin login page
- Protected admin routes
- KPI dashboard cards
- Product create/update/delete
- Order status updates
- Contact inbox with status workflow

## Motion and Icons
- Framer Motion for:
  - page transitions
  - fade/slide section reveals
  - staggered product grid animation
  - hover/click micro-interactions
- Lucide icons for:
  - cart/navigation
  - product actions
  - feature highlights
  - contact section

## State Management
- React Context API for global cart
- localStorage persistence (`bayt_shop_cart`)
- API cart synchronization
- Admin auth context persists login token in localStorage (`token`)
