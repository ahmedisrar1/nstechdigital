import { Link } from "react-router-dom";
import * as Fi from "react-icons/fi";
import { posts } from "../data/blog";

function formatDate(iso) {
  try {
    const d = new Date(iso);
    const day = d.getDate();
    const mon = d.toLocaleString("en-US", { month: "short" });
    return `${day}${mon}`;
  } catch {
    return "";
  }
}

export default function BlogLatest() {
  if (!posts || posts.length === 0) return null;

  const [feature, ...rest] = posts;

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-4" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">OUR LATEST BLOG</span>
          <h2 className="display-5 fw-bold text-white mt-3 mb-0">
            Technology that inspires us
            <br className="d-none d-md-inline" />
            Technology for all
          </h2>
        </div>

        <div className="row g-4">
          {/* Feature card */}
          <div className="col-lg-7" data-aos="fade-up">
            <Link to={`/blog-details/${feature.id}`} className="text-decoration-none">
              <article className="blog-feature">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="bf-overlay"></div>
                <div className="bf-content">
                  <div className="bf-meta text-muted small mb-2">
                    <span className="me-3 d-inline-flex align-items-center">
                      <Fi.FiCalendar className="me-1 text-success" />
                      {formatDate(feature.date)}
                    </span>
                    <span className="d-inline-flex align-items-center">
                      <Fi.FiUser className="me-1 text-success" />
                      {feature.author}
                    </span>
                  </div>
                  <h4 className="text-white mb-0">{feature.title}</h4>
                </div>
              </article>
            </Link>
          </div>

          {/* Right list */}
          <div className="col-lg-5" data-aos="fade-up" data-aos-delay="100">
            <div className="d-flex flex-column gap-3">
              {rest.map((p, i) => (
                <Link
                  key={p.id ?? p.slug ?? i}
                  to={`/blog-details/${p.id}`}
                  className="text-decoration-none"
                >
                  <article className="blog-item">
                    <div className="bi-thumb">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>
                    <div className="bi-body">
                      <div className="text-muted small mb-1">
                        <span className="me-3">
                          <Fi.FiCalendar className="me-1 text-success" />
                          {formatDate(p.date)}
                        </span>
                        <span>
                          <Fi.FiUser className="me-1 text-success" />
                          {p.author}
                        </span>
                      </div>
                      <h6 className="mb-0 text-white">{p.title}</h6>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
