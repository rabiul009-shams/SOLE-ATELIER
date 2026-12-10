# SOLE ATELIER — WordPress and WooCommerce Migration Guide

This document outlines a **future** custom WordPress theme. The current deliverable is an HTML/CSS/JavaScript static prototype; no empty PHP files have been added.

## 1. Local XAMPP environment

1. Install a supported version of XAMPP for your operating system; enable Apache and MySQL/MariaDB.
2. Download WordPress from wordpress.org and extract it to `xampp/htdocs/sole-atelier`.
3. In phpMyAdmin at `http://localhost/phpmyadmin`, create a database, e.g. `sole_atelier_wp`.
4. Open `http://localhost/sole-atelier`, finish WordPress setup with a unique administrator account.
5. In **Plugins → Add New**, install and activate **WooCommerce**.
6. Configure local development permalinks (e.g. **Post name**) and verify Apache's rewrite module and `.htaccess` support. Do not use real payment credentials in local development.
7. Add a new custom theme under `wp-content/themes/sole-atelier/`, activate it in **Appearance → Themes**, and migrate components incrementally.

## 2. Translating the static structure into template files

| Current frontend | Future WordPress file or system |
|---|---|
| Repeated HTML document head, announcement and top navigation | `header.php` with `wp_head()`, `wp_body_open()` and accessible navigation |
| Repeated footer sections and close tags | `footer.php` with `wp_footer()` |
| `index.html` homepage | `front-page.php` with customizable homepage sections |
| Reusable product cards, newsletter, category tiles | `template-parts/product-card.php`, `template-parts/newsletter.php`, etc. |
| `about.html`, `contact.html`, `delivery.html`, `returns.html`, `care.html`, `size-guide.html` | Standard WordPress pages displayed with `page.php` or targeted page templates |
| Static collection/category filters | WooCommerce taxonomy archives and product filtering |
| `shop.html` | WooCommerce shop archive (`archive-product.php` or supported WooCommerce blocks) |
| `product.html?slug=...` | WooCommerce product permalink routed to `single-product.php` / templates |
| `cart.html`, `checkout.html` | WooCommerce cart and checkout blocks / templates |
| `account.html`, `login.html`, `register.html` | WooCommerce **My Account**, login/registration and order history |

Use `get_header()` / `get_footer()` in WordPress templates and template parts using `get_template_part()` rather than copying the HTML shell.

## 3. Loading CSS, JavaScript, icon assets and fonts

In the future `functions.php`, register and enqueue styles/scripts using `wp_enqueue_style()` and `wp_enqueue_script()`, referring to `get_theme_file_uri()` for local theme assets. Enqueue only the code needed for the page. Prefer locally bundled licensed icon/font assets or audited CDN loading; preserve system font fallbacks. Pass configuration through `wp_add_inline_script()` or `wp_localize_script()` with properly escaped values if necessary. Use WooCommerce's built-in scripts for cart and checkout rather than attempting to reuse localStorage checkout logic in production.

## 4. Migrating the product catalog

- Recreate the 12 demo items in **Products → Add New** as **WooCommerce variable products**.
- Define global attributes **Colour** and **EU Size**, enable **Used for variations**.
- Create a distinct variation for every valid colour-and-size combination. Set price, stock status, SKU, variation image, weight and measurements for every real item.
- Import from a cleaned CSV if useful. Replace demo SKU/slugs with merchant SKUs and verify every variant against actual supply records.
- Convert categories to WooCommerce product categories (Lifestyle, Running, Basketball, Minimal, Limited Edition).
- Replace concept SVG art with accurate, legally licensed original product photography and verify actual materials and care instructions.
- Store real inventory and only publish substantiated availability and authenticity claims.

## 5. Cart, checkout and accounts

**Remove** the current `localStorage` cart and demo checkout entirely for live commerce. WooCommerce stores carts in server-backed sessions and validates selected variation IDs, stock, quantities and prices server-side. Use WooCommerce built-in cart and checkout flows.

Replace browser-only registration/login with WordPress/WooCommerce account creation, password hashing, email verification as appropriate, reset flows, privacy policy and security protections. Keep profiles and order data in WordPress/WooCommerce database tables rather than browser storage. Add spam prevention, transaction email delivery, order fulfilment and admin workflows.

## 6. Permalinks and link migration

Current static deep link: `product.html?slug=atelier-one`.

Future link example: `https://yourdomain.bd/product/atelier-one/`.

- Preserve slugs where appropriate and establish **301 redirects** from legacy URLs to new product permalinks, including query-string routes where hosting supports rewrite rules.
- Update internal product card links to `get_permalink($product_id)`.
- Build an HTML sitemap or XML sitemap and validate all canonical links and redirects.
- Preserve category-filter landing pages with WooCommerce taxonomy URLs or supported filter arguments.
- Keep a redirect plan before retiring GitHub Pages, especially if indexed in search results.

## 7. Bangladesh store configuration

- In **WooCommerce → Settings → General**, set selling/shipping countries to **Bangladesh**, and currency to **Bangladeshi taka (BDT)**.
- In **WooCommerce → Settings → Shipping**, create zones for **Dhaka** and **Outside Dhaka** with accurate lists of areas/postcodes, and configure real shipping rates and free-shipping thresholds.
- Confirm VAT and taxation requirements with a qualified local professional. Enter verified tax rates and whether prices are inclusive/exclusive; do not copy demo policy figures blindly.
- Publish legally reviewed store terms, return/exchange policies and privacy/contact information.

## 8. Real bKash and Nagad payment gateways

Use only **merchant-approved, maintained gateway plugins** or officially authorized integrations. Obtain merchant accounts, API credentials, and any contractual approval from the payment provider/aggregator. Keep payment secrets in server settings, never in browser JS or the theme repository. Verify signed callbacks/webhooks, idempotency, refunds, cancellations and status reconciliation. Test in sandbox before enabling production.

The **Card** option requires a compliant payment service/hosted checkout; never collect full card data or PIN/OTP directly in a basic custom theme.

## 9. Security and operational readiness

Add HTTPS, secure hosting, backups, staging environment, updates, least-privilege accounts, anti-spam controls, data protection and consent mechanisms. Configure transactional email with a reputable delivery service. Load-test mobile catalog, check accessibility, and test WooCommerce checkout and payment edge cases. Never present the current local demo receipts as actual merchant transactions.

## 10. Migration checklist

- [ ] Set up WordPress and WooCommerce under XAMPP
- [ ] Split shell into WordPress header/footer and template parts
- [ ] Register/enqueue theme assets correctly
- [ ] Import products with verified colour and EU size variations
- [ ] Replace demo art/specifications with verified, licensed assets and data
- [ ] Configure BDT, shipping zones, taxes and shipping fee calculations
- [ ] Set up real customer accounts, orders and server-backed cart
- [ ] Integrate approved payment services and test callbacks/refunds
- [ ] Create permalink redirects and verify incoming indexed links
- [ ] Complete security, accessibility, privacy and checkout QA