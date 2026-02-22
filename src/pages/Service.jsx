import { Link } from "react-router-dom";
import { solutions } from "../data/solutions";
import Pricing from "../sections/Pricing";

export default function Services() {

  return (
    <section className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">What we do</span>
          <h2 className="mt-2">Capabilities designed for growth</h2>
          <p className="text-muted">Click a card to read a brief service overview.</p>
        </div>

        <div className="row g-4">
          {solutions.map((s, i) => (
            <div className="col-md-6 col-xl-4" key={s.slug} data-aos="fade-up" data-aos-delay={i*60}>
              <Link to={`/solutions/${s.slug}`} className="text-decoration-none">
                <article className="svc-card">
                  <div className="svc-media">
                    <img src={s.img} alt={s.title} className="img-fluid" />
                  </div>
                  <div className="svc-body">
                    <h5 className="mb-1">{s.title}</h5>
                    <p className="mb-0 text-muted small">{s.excerpt}</p>
                  </div>
                  <div className="svc-arrow">→</div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <Pricing />
    </section>
  );
}
