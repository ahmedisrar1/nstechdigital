import * as Fi from "react-icons/fi";

const tiers = [
  {
    name: "Essentials",
    label: "Starter Website",
    price: 1000,
    unit: "/project",
    blurb: "Landing pages & small websites.",
    cta: { label: "Get Started", href: "/contact" },
    includes: [
      "Up to 3 pages (React/Vite)",
      "Responsive UI + dark theme",
      "Basic SEO (titles/meta, sitemap)",
      "Deploy to Netlify/Vercel",
      "1 week post-launch support",
    ],
    excludes: [
      "Design system or CMS",
      "Auth / payments",
   
    ],
  },
  {
    name: "Pro",
    label: "Web/App (Mid)",
    price: 1600,
    unit: "/project",
    blurb: "Grow with more pages and features.",
    featured: true, // subtle highlight
    cta: { label: "Get Started", href: "/contact" },
    includes: [
      "Up to 8 pages or basic app",
      "Reusable components / design tokens",
      "Forms with validation + email",
      "Analytics (GA4) + events",
      "Optional Headless CMS hookup",
      "30 days support",
    ],
    excludes: [
      "Complex auth/roles",

    ],
  },
  {
    name: "Scale",
    label: "Web + API/Backend",
    price: 2400,
    unit: "/project",
    blurb: "Full stack: UI + API + database.",
    cta: { label: "Get Started", href: "/contact" },
    includes: [
      "React app with routing/state",
      "Custom API & DB (Node/Laravel/PHP)",
      "Auth (JWT/Sanctum) & roles",
      "Stripe/PayPal payments (if needed)",
      "Dockerized dev & docs (Swagger)",
      "Monitoring + 60 days support",
    ],
    excludes: [
      "Very large scopes (quote needed)",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">Pricing</span>
          <h2 className="mt-2">Project-based packages</h2>
          <p className="text-muted">Web & app development tailored to your scope. Upgrade anytime.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {tiers.map((t, i) => (
            <div key={t.name} className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={i*80}>
              <article className={`price-card ${t.featured ? "price-card--featured" : ""}`}>
                <header className="mb-3">
                  <div className="price-value">
                    <span className="price-currency">$</span>
                    <span className="price-number">{t.price.toFixed(2)}</span>
                    <span className="price-unit">{t.unit}</span>
                  </div>
                  <h5 className="text-white mb-1">{t.name}</h5>
                  <div className="text-muted small">{t.label}</div>
                </header>

                <a href={t.cta.href} className="btn price-cta w-100 d-inline-flex align-items-center justify-content-center mb-3">
                  {t.cta.label} <Fi.FiArrowRight className="ms-2" />
                </a>

                <ul className="list-unstyled mb-0">
                  {t.includes.map((f) => (
                    <li key={f} className="d-flex align-items-start gap-2 mb-2">
                      <Fi.FiCheck className="text-success mt-1" />
                      <span className="text-white-50">{f}</span>
                    </li>
                  ))}
                  {t.excludes?.map((f) => (
                    <li key={f} className="d-flex align-items-start gap-2 mb-2">
                      <Fi.FiX className="text-muted mt-1" />
                      <span className="text-muted">{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
