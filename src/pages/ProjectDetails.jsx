import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import * as Fi from "react-icons/fi";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams();
  const proj = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (proj) {
      document.title = `${proj.title} | Projects`;
      const meta = document.querySelector('meta[name="description"]')
        || Object.assign(document.head.appendChild(document.createElement("meta")), { name: "description" });
      meta.setAttribute("content", (proj.excerpt + " " + proj.details).slice(0, 160));
      window.scrollTo(0, 0);
    }
  }, [proj]);

  if (!proj) {
    return (
      <section className="section">
        <div className="container text-center">
          <h2>Project not found</h2>
          <Link to="/projects" className="btn btn-outline-primary mt-2">Back to Projects</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" data-aos="fade-up">
        <div className="mb-3 d-flex align-items-center gap-3">
          <Link to="/projects" className="text-decoration-none">&larr; Back to Projects</Link>
          <span className="badge badge-soft rounded-pill px-3 py-2">Case study</span>
        </div>

        <div className="row gy-4 align-items-center">
          <div className="col-lg-6">
            <img src={proj.img} alt={proj.title} className="img-fluid rounded-4 border border-success-subtle" />
          </div>
          <div className="col-lg-6">
            <h1 className="fw-bold text-white mb-2">{proj.title}</h1>
            <p className="lead text-muted">{proj.excerpt}</p>
            <p className="text-muted">{proj.details}</p>

            <div className="d-flex flex-wrap gap-2 my-3">
              {proj.stack.map((t) => (
                <span key={t} className="badge rounded-pill bg-dark border border-success-subtle">{t}</span>
              ))}
            </div>

            <ul className="list-unstyled mb-4">
              {proj.features.map((f, i) => (
                <li key={i} className="d-flex align-items-center gap-2 text-muted mb-2">
                  <Fi.FiCheckCircle className="text-success" /> <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="d-flex flex-wrap gap-2">
              {proj.metrics?.map((m) => (
                <span key={m} className="badge rounded-pill bg-success-subtle text-dark">{m}</span>
              ))}
            </div>

            <div className="d-flex gap-2 mt-4">
              <Link to="/contact" className="btn btn-gradient px-3 py-2 rounded-3">Discuss a similar build</Link>
              <a href={proj?.links?.demo || proj?.links?.live || "#"} className="btn btn-outline-secondary px-3 py-2 rounded-3">Live / Demo</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
