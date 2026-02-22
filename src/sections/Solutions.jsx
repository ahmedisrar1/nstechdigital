import { Link } from "react-router-dom";
import * as Icons from "react-icons/fi";
import { solutions } from "../data/solutions";

export default function Solutions() {
  return (
    <section className="section solutions-wrap">
      <div className="container">
        <div className="text-center mb-4" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">Latest solution</span>
          <h2 className="display-6 fw-bold mt-3">Technology that design<br/>makes life easier</h2>
        </div>

        <div className="d-flex flex-column gap-4">
          {solutions.map((s, i) => {
            const Icon = Icons[s.icon] ?? Icons.FiBox;
            return (
              <Link
                to={`/solutions/${s.slug}`}
                key={s.slug}
                className="solution-row text-decoration-none"
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="row g-0 align-items-center">
                  <div className="col-lg-4 px-4 px-lg-5 py-4">
                    <div className="d-flex align-items-center gap-3">
                      <span className="solution-icon">
                        <Icon size={22} />
                      </span>
                      <h5 className="mb-0 text-white">{s.title}</h5>
                    </div>
                  </div>
                  <div className="col-lg-6 px-4 px-lg-5 py-4">
                    <p className="mb-0 text-muted small">{s.excerpt}</p>
                  </div>
                  <div className="col-lg-2 px-4 py-4">
                    <div className="solution-cta ms-lg-auto">
                      <span className="arrow">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
