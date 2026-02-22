import * as Fi from "react-icons/fi";

export default function WorkProcess() {
  const steps = [
    {
      title: "Plan",
      text:
        "We clarify goals, audiences, and success metrics, then map features and timelines so everyone knows the path forward.",
      Icon: Fi.FiAlertCircle,
    },
    {
      title: "Polish",
      text:
        "Design + build with quick iterations. We refine UX, performance and accessibility until it feels fast and effortless.",
      Icon: Fi.FiSettings,
    },
    {
      title: "Prototype",
      text:
        "Test ideas quickly with realistic prototypes. Validate flows, content, and visuals before full development.",
      Icon: Fi.FiMessageSquare,
    },
  ];

  return (
    <section className="section wp-wrap">
      <div className="container">
        <div className="text-center mb-4" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">Work process</span>
          <h2 className="display-6 fw-bold mt-3 text-white">
            Transforming <br className="d-none d-md-inline" />
            businesses with AI
          </h2>
        </div>

        <div className="row justify-content-center align-items-start text-center g-5 position-relative">
          {steps.map(({ title, text, Icon }, i) => (
            <div className="col-10 col-md-6 col-lg-4" key={title} data-aos="zoom-in-up" data-aos-delay={i*120}>
              <div className="wp-step">
                <div className="wp-circle">
                  <span className="wp-icon"><Icon size={34} /></span>
                </div>
                <h5 className="text-white mt-3 mb-1">{title}</h5>
                <p className="text-muted small mx-auto" style={{maxWidth:360}}>{text}</p>
              </div>

      
              {i < 2 && (
                <span className={`wp-arrow wp-arrow-${i+1} d-none d-lg-block`} aria-hidden="true">
                  <svg width="220" height="70" viewBox="0 0 220 70" fill="none">
                    <defs>
                      <marker id={`arr-${i}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                        <path d="M0,0 L8,4 L0,8" stroke="#9FEFBC" strokeWidth="2" fill="none"/>
                      </marker>
                    </defs>
                    <path d="M10 50 C 80 10, 140 10, 210 40"
                          stroke="#9FEFBC" strokeWidth="2" strokeDasharray="6 8"
                          markerEnd={`url(#arr-${i})`} opacity=".8"/>
                  </svg>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
