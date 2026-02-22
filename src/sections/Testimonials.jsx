import { useRef } from "react";
import * as Fi from "react-icons/fi";

const items = [
  {
    score: 99,
    text:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form. Clear process, quick delivery, and great communication.",
    name: "Camila Williamson",
    role: "System Integration",
    avatar: "https://i.pravatar.cc/96?img=32",
    stars: 5,
  },
  {
    score: 99,
    text:
      "They turned our brief into a fast, accessible product. Metrics improved within weeks and the handover docs were spotless.",
    name: "Madeline Gibson",
    role: "Data Analytics",
    avatar: "https://i.pravatar.cc/96?img=15",
    stars: 5,
  },
  {
    score: 99,
    text:
      "Superb UX polish and dependable releases. The team was flexible with scope while keeping timelines realistic.",
    name: "Brooklyn Simmons",
    role: "UI/UX Design",
    avatar: "https://i.pravatar.cc/96?img=48",
    stars: 5,
  },
];

export default function Testimonials() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.9), behavior: "smooth" });
  };

  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="badge badge-soft rounded-pill px-3 py-2">Testimonial</span>
            <h2 className="display-6 fw-bold mt-3 text-white mb-0">
              The future is here <br className="d-none d-md-inline" />
              Innovation that matters
            </h2>
          </div>

          <div className="d-none d-md-flex align-items-center gap-2">
            <button className="t-nav" aria-label="Previous" onClick={() => scrollBy(-1)}>
              <Fi.FiArrowLeft />
            </button>
            <button className="t-nav" aria-label="Next" onClick={() => scrollBy(1)}>
              <Fi.FiArrowRight />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div ref={trackRef} className="t-track d-flex gap-4 overflow-auto no-scrollbar" data-aos="fade-up">
          {items.map((t, i) => (
            <article key={i} className="t-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="t-score">{t.score}</span>
                <span className="t-stars" aria-label={`${t.stars} out of 5`}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Fi.FiStar key={j} />
                  ))}
                </span>
              </div>

              <p className="text-muted small mb-4">{t.text}</p>

              <div className="d-flex align-items-center gap-3 mt-auto">
                <img src={t.avatar} alt={t.name} className="t-avatar" />
                <div>
                  <div className="fw-semibold text-white">{t.name}</div>
                  <div className="small text-muted">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* mobile nav */}
        <div className="d-flex d-md-none justify-content-end gap-2 mt-3">
          <button className="t-nav" onClick={() => scrollBy(-1)} aria-label="Previous">
            <Fi.FiArrowLeft />
          </button>
          <button className="t-nav" onClick={() => scrollBy(1)} aria-label="Next">
            <Fi.FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
