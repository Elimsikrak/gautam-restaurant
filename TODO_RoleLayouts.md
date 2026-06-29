# Role navigation fix - checklist

## What I changed

- Added missing nested layouts so Expo Router can match `/admin/*`, `/cashier/*`, `/kitchen/*` to their internal pages.

### 1) Added `app/Cashier/_layout.tsx`

Registers nested routes:

- `index` → `app/Cashier/index.tsx` (Cashier login)
- `dashboard` → `app/Cashier/dashboard.tsx`
- `counter-payment` → `app/Cashier/counter-payment.tsx`
- `customer-list` → `app/Cashier/customer-list.tsx`

### 2) Added `app/Kitchen/_layout.tsx`

Registers nested routes:

- `index` → `app/Kitchen/index.tsx` (Kitchen login)
- `dashboard` → `app/Kitchen/dashboard.tsx`

### 3) Added `app/Admin/_layout.tsx`

Registers nested routes:

- `index` → `app/Admin/index.tsx` (Admin login)
- `dashboard` → `app/Admin/dashboard.tsx`
- `menu` → `app/Admin/menu.tsx`
- `users` → `app/Admin/users.tsx`
- `tables` → `app/Admin/tables.tsx`
- `reports` → `app/Admin/reports.tsx`

## Why this was necessary

Without those `_layout.tsx` files, navigating like `/admin/dashboard` could result in **Unmatched Route / Page could not be found** because the route tree for those role folders didn’t know how to render their child pages.

## Current status

- Web navigation is starting, but you reported: **Unmatched Route / Page could not be found**.

## Next fix to do (no “whole file” rewrite)

1. Find which exact route is unmatched (example: `/admin/menu`, `/cashier/counter-payment`, etc.).
2. Ensure the route path used in `router.push()` matches the file name registered in the role `_layout.tsx`.
3. Common causes:
   - The `_layout.tsx` registered `menu` but the app navigates to `/admin/menu` while the actual file is not in the expected name/location.
   - Some routes might be importing wrong paths (like extra parentheses folders).

## Needed from you

- The exact unmatched path shown in the browser error (e.g. `Cannot find route: /admin/reports`).
- Or a screenshot/text of the unmatched route message.
