import * as Fi from "react-icons/fi";

const items = [
  {
    title: "Tech support",
    text:
      "Corporate restructuring an the refers to the process and re-organizing teams for reliability and speed.",
    icon: Fi.FiMessageSquare,
  },
  {
    title: "Robo Genius",
    text:
      "Build custom GPT prompts and tools to automate answers, drafts, and ops without sacrificing quality.",
    icon: Fi.FiMessageSquare,
  },
  {
    title: "Vision AI",
    text:
      "Computer-vision pipelines for classification, OCR, and QA with dashboards and alerts.",
    icon: Fi.FiMessageSquare,
  },
];

export default function CustomPrompts() {
  return (
    <section className="section prompts-wrap">
      <div className="container">
        <div className="text-center mb-4" data-aos="fade-up">
          <span className="badge badge-soft rounded-pill px-3 py-2">Custom Prompts</span>
          <h2 className="display-6 fw-bold mt-3 text-white">
            Revolutionizing <br className="d-none d-md-inline" />
            industries with AI
          </h2>
        </div>

        <div className="row g-5">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className="col-lg-4"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="prompt-col h-100">
                  <span className="prompt-icon mb-3">
                    <Icon size={20} />
                  </span>
                  <h5 className="text-white mb-2">{it.title}</h5>
                  <p className="text-muted mb-0">{it.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
