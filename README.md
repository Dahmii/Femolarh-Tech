# doobrystore

A production-ready, mobile-first e-commerce site for **doobrystore** (Computer Village, Ikeja) — Brand New & Premium UK-Used phones, laptops, and electronics. Built with **Next.js 14 (App Router)**, Tailwind CSS, a built-in **backend API**, **Paystack** payment integration, and a **WhatsApp** inquiry/ordering system.

## Quick start

```bash
npm install
cp .env.example .env.local   # add your Paystack keys (see below)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## What's inside

### Frontend (mobile-first, dark theme)
- **Home** (`/`) — hero, circular category navigation, featured/new/UK-used product rails, store location banner
- **Shop** (`/shop`) — search, category & condition filters, sorting, all backed by the live API
- **Product detail** (`/product/[slug]`) — specs, stock, quantity picker, Add to Cart, Buy Now, "Ask on WhatsApp"
- **Cart** (`/cart`) — quantity editing, subtotal, checkout or WhatsApp order
- **Checkout** (`/checkout`) — delivery details form, Paystack card/transfer payment, or WhatsApp order confirmation
- **Order confirmation** (`/order/[id]`)
- Sticky header with search + cart badge, mobile bottom tab bar (Home / Shop / Cart / WhatsApp), floating WhatsApp button on desktop, footer with store address & "Nationwide Delivery" messaging

### Backend API (Next.js Route Handlers — swap for Express/Django without touching the frontend contract)
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/products` | List/search/filter products (`?category=&condition=&q=&sort=&min=&max=&featured=`) |
| GET | `/api/products/:id` | Single product by id or slug |
| POST | `/api/orders` | Create an order (server re-prices from the catalog — client totals are never trusted) |
| GET | `/api/orders/:id` | Fetch an order for the confirmation page |
| POST | `/api/payment/verify` | Verifies a Paystack transaction reference server-side before marking an order paid |
| POST | `/api/inquiries` | Logs a customer inquiry and returns a ready WhatsApp deep link |

**Data layer:** `lib/data.js` holds the product catalog (22 seed products across iPhone, Samsung, Laptop, Accessories, Games, Audio, Tablets, Watches). `lib/db.js` is a small file-backed store for orders/inquiries — it's intentionally isolated so you can swap it for Postgres/Prisma, MongoDB, or Supabase by editing only that one file; no API route or component needs to change.

### Payments
Integrated via [Paystack](https://paystack.com) (`react-paystack`), the standard provider for Nigerian NGN checkout (cards, bank transfer, USSD).

1. Create a Paystack account → Settings → API Keys & Webhooks.
2. Add to `.env.local`:
   ```
   NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_...
   PAYSTACK_SECRET_KEY=sk_test_...
   ```
3. Without these set, the "Pay with Card / Transfer" button shows a friendly message and customers can still complete an order via WhatsApp — the site never breaks if payment isn't configured yet.
4. Switch `pk_test_ / sk_test_` for `pk_live_ / sk_live_` when you're ready to accept real payments.

### WhatsApp integration
Every inquiry/order path (product page, cart, checkout, footer, mobile nav, floating button) builds a `wa.me` deep link with a pre-filled message. Update the number in `lib/data.js`:

```js
export const BUSINESS = {
  whatsappNumber: "2348012345678", // your WhatsApp Business number, digits only
  ...
};
```

## Editing store details
Business name, address, delivery messaging, and WhatsApp number all live in one place: `lib/data.js` → `BUSINESS`. Product catalog lives in the same file → `PRODUCTS`. Category icons are hand-drawn SVGs in `components/CategoryIcon.js` — add a new category by adding an entry to `CATEGORIES` and a matching icon.

## Deploying
The fastest path is [Vercel](https://vercel.com) (built by the Next.js team):
1. Push this project to a GitHub repo.
2. Import it in Vercel.
3. Add the two Paystack env vars in Project Settings → Environment Variables.
4. Deploy.

Any Node.js host that supports Next.js (Render, Railway, a VPS with `npm run build && npm run start`) also works. If you move to a separate Express/Django backend, point the frontend's `fetch` calls (in `app/shop/ShopView.js`, `app/checkout/page.js`, `app/cart/page.js`, `app/order/[id]/page.js`) at that API's base URL instead of the relative `/api/...` paths.

## Project structure
```
app/
  page.js                 Home
  shop/                   Catalog + filters
  product/[slug]/         Product detail
  cart/                   Cart
  checkout/               Checkout + Paystack
  order/[id]/             Order confirmation
  api/                    Backend routes (products, orders, payment, inquiries)
components/               Header, MobileNav, Footer, ProductCard, CategoryNav, CartProvider, ...
lib/
  data.js                 Product catalog + business info (edit here)
  db.js                   Orders/inquiries persistence (swap for a real DB here)
  whatsapp.js             wa.me link builders
```
