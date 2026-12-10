# SOLE ATELIER — Luxury Sneaker Store (Frontend Demo)

**Exceptional sneakers. Everyday expression.** A complete static e-commerce learning project built for Bangladesh, with all prices in **BDT (৳)**.

> **Important:** SOLE ATELIER is a fictional student concept. The twelve products, inventory, materials, service promises, returns rules, payments and order confirmations are **demonstration content**. No actual orders, payments, deliveries, subscriptions or emails take place.

## Get started (beginner-friendly)

1. Download and extract the complete ZIP.
2. Open a terminal in the extracted **SOLE-ATELIER** folder.
3. Start a local web server (required for fetching JSON catalog files):

   ```bash
   python -m http.server 8000
   ```

4. Visit **http://localhost:8000/index.html** in your browser. Do **not** double-click the HTML file because `file://` can block `fetch()` of JSON.
5. Alternatives: VS Code **Live Server** extension or `npx serve .`.

### Try the shopping flow

1. Open **Shop**, search for `court` or choose a category, colour, size and price filter.
2. Click a sneaker and **select a colour, then an available EU size**.
3. Add it to the bag. Repeat with a different colour or size to see separate entries.
4. Adjust quantity, apply a sample coupon, choose delivery area.
5. Click **Demo checkout**, enter an example name, valid Bangladesh mobile number (e.g. `01712345678`) and an example address.
6. Choose *Cash on Delivery*, *bKash*, *Nagad*, or *Card* as a **label only**. No payment data are collected.
7. Confirm to see a locally saved **demo receipt** in **Account → Local order history**.
8. Use **Profile → Delete local profile & receipts** to erase local profile/order data.

### Demo coupon rules

| Code | Rule |
|---|---|
| `ATELIER10` | 10% off subtotal ≥ ৳12,000, maximum ৳1,800 |
| `WELCOME500` | ৳500 off subtotal ≥ ৳10,000 |

Demo delivery: **Dhaka ৳90**, **outside Dhaka ৳160**, **free if subtotal ≥ ৳15,000**. These are illustrative rates, not merchant quotes.

## Project pages

- `index.html` — editorial homepage, new arrivals, selected products, categories, stories, newsletter
- `shop.html` — catalog, product search, category/colour/size/price filters, sorting, URL-state persistence
- `product.html?slug=atelier-one` — shareable product page with gallery, colour & size selection, size guide and purchase actions
- `cart.html` — browser-local cart, separate variants, coupon, shipping and totals
- `checkout.html` — validated demo checkout; `checkout.html?mode=buy` uses a temporary Buy Now selection
- `confirmation.html?id=...` — demo order confirmation
- `account.html`, `login.html`, `register.html` — browser-local profile and receipts; **no passwords**
- `collections.html`, `about.html`, `contact.html`, `delivery.html`, `returns.html`, `care.html`, `size-guide.html`

## Technical structure

```text
SOLE-ATELIER/
├── index.html, shop.html, product.html, cart.html ...
├── assets/
│   ├── css/main.css
│   ├── js/
│   │   ├── app.js          # page router and page-specific content
│   │   ├── components.js   # navigation, footer, product cards, shared UI
│   │   ├── core.js         # catalog/config loading, escapes, dialogs
│   │   ├── filters.js      # URL-persisted shop filters and sorting
│   │   ├── product.js      # product detail selection and gallery
│   │   ├── cart.js         # validated cart, totals and Buy Now
│   │   ├── checkout.js     # demo checkout and receipts
│   │   └── account.js      # local profiles and history
│   ├── data/products.json
│   ├── data/store-config.json
│   └── images/            # local original concept sneaker artwork
├── IMAGE_CREDITS.md
├── WORDPRESS_MIGRATION_GUIDE.md
└── README.md
```

The project uses HTML5, CSS3, vanilla ES modules, Lucide icons (loaded from a CDN) and Google Fonts with system fallbacks. **Icons and optional web fonts use internet access.** All product images are local SVG assets.

### GitHub Pages

Create a public repository, upload **the contents of this folder** to repository root, then navigate to **Settings → Pages → Deploy from a branch → main / (root)**. GitHub Pages will serve all relative links and assets under `https://USERNAME.github.io/REPOSITORY/`. Opening individual products directly works via `product.html?slug=...`.

### Client-side data and privacy

The cart, coupon and demo profile/receipts use `localStorage`, except the Buy Now draft, which uses `sessionStorage`. Startup validates saved cart products, colour variants, EU sizes and quantity limits. Invalid or obsolete entries are removed. Deleting the demo profile and history does **not** delete the cart. A real store requires secure server-side storage and authentication; browser storage is not secure.

### Media credits

See [IMAGE_CREDITS.md](IMAGE_CREDITS.md). Artwork is concept material reworked from an existing STRIDE workspace vector illustration; **not product photography**, nor an assertion of actual inventory or licensing of any third-party trademarks. If launching a real store, replace every concept asset with verified, properly licensed, item-specific photographs.

## What is and is not functional

**Working in the browser:** responsive navigation, search and filters, shareable product URLs, selectable sizes/colours, validated cart and quantity changes, sample coupons/fees, Buy Now, demo checkout, receipt generation, local order history, mock registration/login, form validation and clear feedback.

**Demo only:** availability/stock, delivery, returns, contact/newsletter submissions, profile identity, payment choices, generated orders and receipts. No card numbers, PINs, OTPs, or passwords are requested. There is **no payment gateway, authentication server, email delivery, database, WooCommerce store or real fulfilment**.

See [WORDPRESS_MIGRATION_GUIDE.md](WORDPRESS_MIGRATION_GUIDE.md) to upgrade this prototype into a future WordPress/WooCommerce store. Hosting and third-party services would be required for real commerce.

## Developer checks

Run `node --experimental-default-type=module tests/catalog_cart_checks.mjs` and `SOLETEST_PAGE=product node --experimental-default-type=module tests/page_render_smoke.mjs`. A real browser should additionally be used to validate visual layouts and pointer/keyboard interactions before launching a production site.