import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDiscuss() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">Project discuss</span>
          <h2 className="mt-2">Recent builds & what’s inside</h2>
          <p className="text-muted">Click a card to see a concise breakdown with stack, features, and KPIs.</p>
        </div>

        <div className="row g-4">
          {projects.map((p, i) => (
            <div className="col-md-6 col-xl-4" key={p.slug} data-aos="fade-up" data-aos-delay={i * 80}>
              <Link to={`/projects/${p.slug}`} className="text-decoration-none">
                <article className="proj-card">
                  <div className="proj-media">
                    <img src={p.img} alt={p.title} className="img-fluid" />
                  </div>
                  <div className="proj-body">
                    <h5 className="mb-1 text-white">{p.title}</h5>
                    <p className="small text-muted mb-2">{p.excerpt}</p>
                    <div className="d-flex flex-wrap gap-2 small">
                      {p.stack.slice(0, 3).map((t) => (
                        <span key={t} className="badge rounded-pill bg-dark border border-success-subtle">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="proj-arrow">→</div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
