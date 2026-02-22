export const projects = [
  {
    slug: "pos-frontend",
    title: "POS Frontend (React)",
    excerpt: "Fast, touch-first POS UI for retail counters.",
    img: "/images/pos frontend.webp",
    stack: ["React", "Vite", "Redux Toolkit", "React Router", "Bootstrap 5", "IndexedDB/PWA"],
    details:
      "Counter-ready POS built in React/Vite with keyboard shortcuts and touch gestures. Offline-first (PWA) using IndexedDB + background sync. Barcode scanner support, quick cart, discounts/taxes, split payments, receipt print/thermal, hold & resume carts, cash drawer triggers, and cashier shift logs. Deployed as a kiosk-friendly web app with automatic updates and role-gated screens.",
    features: [
      "Touch + keyboard shortcuts",
      "Offline cart & sync (PWA)",
      "Barcode scanner / quick add",
      "Discounts, taxes, split pay",
      "Thermal receipt & hold cart",
      "Cashier roles & shift logs"
    ],
    metrics: ["<1s LCP on 4G", "<180 KB initial JS", "100% Lighthouse PWA"],
    links: { demo: "#", repo: "#" }
  },
{
  slug: "pos-backend",
  title: "POS Backend (PHP/Laravel)",
  excerpt: "Inventory, billing, and reporting APIs built with PHP 8 / Laravel.",
  img: "/images/pos backend.webp",
  stack: [
    "PHP 8.2",
    "Laravel 11",
    "MySQL/PostgreSQL",
    "Redis",
    "Sanctum/JWT",
    "Queues (Horizon)",
    "Docker/Nginx"
  ],
  details:
    "Production-grade POS backend in Laravel 11 with multi-store inventory, stock movements, purchase/sale invoices, returns, suppliers/customers, and flexible tax rules. Strong RBAC via policies & gates (spatie/permission optional), API auth with Sanctum or JWT, and full audit trails. Includes sales/margin/tax/top-items reports, CSV/Excel exports, scheduled backups, and webhooks to sync accounting/ERP. Caching (Redis) and queued jobs (Horizon) keep responses fast. Local dev is Dockerized; OpenAPI docs are auto-generated; CI runs tests and static analysis before deploy.",
  features: [
    "Products/SKUs/variants & stock movements",
    "Invoices, returns, suppliers & customers",
    "RBAC (policies/gates) + token auth",
    "Reports, CSV/Excel export",
    "Webhooks & scheduled tasks",
    "Observability (Telescope/Sentry)"
  ],
  metrics: ["p95 < 150ms", "Zero-downtime deploy", "OpenAPI 3.1 docs"],
  links: { docs: "#", repo: "#" }
}
,
  {
    slug: "react-ecommerce",
    title: "React E-commerce Website",
    excerpt: "Modern storefront with SEO and blazing speed.",
    img: "/images/ecom.webp",
    stack: ["React", "React Router", "Stripe/PayPal", "Headless CMS", "GA4/Clarity"],
    details:
      "Responsive storefront with faceted search, smart caching, and accessible UX. Product pages use structured data (JSON-LD), image CDNs, and lazy-loading for top Core Web Vitals. Cart/checkout flow integrates Stripe/PayPal, coupon logic, and order emails. Admin-friendly content via Headless CMS, multilingual support, and analytics dashboards for funnels and revenue.",
    features: [
      "Catalog + filters + wishlists",
      "SEO (schema, CWV, sitemaps)",
      "Secure checkout (Stripe/PayPal)",
      "Coupons/taxes/shipping rules",
      "Headless CMS for content",
      "Analytics & conversion funnels"
    ],
    metrics: ["LCP ~0.9s", "CLS < 0.02", "100% A11y checks"],
    links: { live: "#", repo: "#" }
  }
];
