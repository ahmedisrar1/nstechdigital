import { useForm } from "react-hook-form";
import React, { useState } from "react";
import TopBarNotice from "../sections/TopBarNotice";


export default function Contact() {
  const WHATSAPP_NUMBER = "923290887558";
  const API_URL = "http://localhost/codeelevate/contact.php";

  const [bar, setBar] = useState({ open: false, type: "success", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // robust JSON parse
      const ct = res.headers.get("content-type") || "";
      const txt = await res.text();
      const json = ct.includes("application/json") ? JSON.parse(txt) : { ok: res.ok };

      if (!json.ok) throw new Error(json.error || "Failed to send");

      setBar({ open: true, type: "success", message: "Thanks! Your message was sent" });
      reset();
    } catch (err) {
      setBar({ open: true, type: "error", message: err.message || "Something went wrong" });
    }
  };

  const waText = encodeURIComponent(
`Hello! I'd like to discuss a project.
Name: ${watch("name") || ""}
Email: ${watch("email") || ""}
Phone: ${watch("phone") || ""}

Message:
${watch("message") || ""}`
  );
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  return (
    <>
      {/* If you have a fixed navbar (e.g. 56px tall), pass offset={56} */}
      <TopBarNotice
        open={bar.open}
        type={bar.type}
        message={bar.message}
        onClose={() => setBar((b) => ({ ...b, open: false }))}
        offset={0}
      />

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Let’s talk</h2>
            <p className="text-muted">Tell us about your project.</p>
          </div>

          <form
            className="row g-3 mx-auto"
            style={{ maxWidth: 720 }}
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                {...register("name", { required: true })}
                placeholder="Your name"
              />
              {errors.name && <div className="invalid-feedback">Name is required.</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                {...register("email", { required: true })}
                placeholder="you@company.com"
              />
              {errors.email && <div className="invalid-feedback">Email is required.</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                {...register("phone")}
                placeholder="+971 50 000 0000"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Message</label>
              <textarea
                rows="4"
                className={`form-control ${errors.message ? "is-invalid" : ""}`}
                {...register("message", { required: true })}
                placeholder="Briefly describe your project, timeline, and budget…"
              />
              {errors.message && <div className="invalid-feedback">Message is required.</div>}
            </div>

            <div className="col-12 d-flex flex-wrap gap-2">
              <button className="btn btn-gradient" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send"}
              </button>

              <a
                href="mailto:syedahmedisrar12@gmail.com?subject=Project%20Inquiry"
                className="btn btn-outline-secondary"
              >
                Email us
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="btn d-inline-flex align-items-center"
                style={{ background: "#22c55e", color: "#0b0f14", fontWeight: 600 }}
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none" className="me-2">
                  <path d="M19.2 17.4c-.3-.2-1.7-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.1-.3.2-.6.1-1.7-.7-3-2-3.9-3.6-.1-.2 0-.4.1-.6.2-.2.4-.5.6-.7.1-.2.2-.4.3-.6 0-.2 0-.4 0-.6 0-.2-.6-1.5-.8-1.9-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 3 0 1.7 1.2 3.3 1.4 3.5.2.3 2.4 3.8 5.9 5.2.8.3 1.5.6 2.1.7.9.3 1.7.3 2.3.2.7-.1 2.1-.9 2.4-1.8.3-.9.3-1.6.2-1.8-.1-.2-.2-.2-.5-.4z" fill="#0b0f14"/>
                  <path d="M26.8 5.2A13 13 0 0 0 5.1 26.9L4 30.9l4.1-1.1A13 13 0 0 0 26.8 5.2Zm-1.9 18.7a10.6 10.6 0 1 1 0-15 10.6 10.6 0 0 1 0 15Z" fill="#0b0f14"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
