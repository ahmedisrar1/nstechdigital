import { useState } from "react";
import * as Fi from "react-icons/fi";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("Please enter a valid email.");
      return;
    }
    // TODO: send to your backend / Mailchimp etc.
    setStatus("Thanks! You’re subscribed.");
    setEmail("");
  };

  return (
    <section className="section">
      <div className="container">
        <div className="nl-wrap p-4 p-md-5 rounded-4" data-aos="fade-up">
          <div className="text-center mx-auto" style={{ maxWidth: 880 }}>
            <span className="badge badge-soft rounded-pill px-3 py-2">Newsletter</span>

            <h2 className="display-6 fw-bold text-white mt-3">
              Technology Making the <br className="d-none d-md-inline" />
              world a smaller
            </h2>

            <p className="text-muted mb-4">
              It is a long established fact that a reader will be distracted by the readable
              content of a page when looking at its layout. The point of using Lorem.
            </p>

            <form
              onSubmit={onSubmit}
              className="d-flex flex-column flex-md-row gap-2 justify-content-center align-items-stretch"
            >
              <label htmlFor="nl-email" className="visually-hidden">Email</label>
              <input
                id="nl-email"
                type="email"
                className="form-control nl-input"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="btn nl-btn d-inline-flex align-items-center justify-content-center">
                Subscribe Now <Fi.FiArrowRight className="ms-2" />
              </button>
            </form>

            {status && (
              <div className={`small mt-2 ${/Thanks/i.test(status) ? "text-success" : "text-danger"}`} role="status">
                {status}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
