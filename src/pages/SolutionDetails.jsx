import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import * as Fi from "react-icons/fi";
import { solutions } from "../data/solutions";

export default function SolutionDetails() {
  const { slug } = useParams();
  const item = solutions.find(s => s.slug === slug);


  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!item) {
    return (
      <section className="section">
        <div className="container text-center">
          <h2>Solution not found</h2>
          <Link to="/solutions" className="btn btn-outline-primary mt-2">Back to Solutions</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" data-aos="fade-up">
        <div className="mb-3 d-flex align-items-center gap-3">
          <Link to="/" className="text-decoration-none">&larr; Back to Solutions</Link>
          <span className="badge badge-soft rounded-pill px-3 py-2">Brief details</span>
        </div>

        <div className="row gy-4 align-items-center">
     
          <div className="col-lg-7">
            <h1 className="fw-bold mb-2">{item.title}</h1>
        
            <p className="lead text-muted mb-3">{item.excerpt}</p>

      
            <div className="card-feature p-3 p-lg-4 mb-4">
              <p className="mb-0 text-muted">{item.details}</p>
            </div>

   
            <h6 className="mb-2">Key features</h6>
            <ul className="list-unstyled mb-4">
              {item.features.map((f, i) => (
                <li key={i} className="d-flex align-items-center gap-2 text-muted mb-2">
                  <Fi.FiCheckCircle className="text-success" /> <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="d-flex gap-2">
              <Link to="/contact" className="btn btn-gradient px-3 py-2 rounded-3">Get a quote</Link>
             
            </div>
          </div>

 
          {item.img && (
            <div className="col-lg-5">
              <div className="p-2 rounded-4" style={{ background: "var(--nf-grad)" }}>
                <img src={item.img} alt={item.title} className="img-fluid rounded-3" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
