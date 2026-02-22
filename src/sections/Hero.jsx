import { hero } from "../data/site";

export default function Hero() {
  return (
    <header className="section hero-wrap" style={{ paddingTop: 96 }}>
      <div className="container">
        <div className="row align-items-center gy-4">
   
          <div className="col-lg-6" data-aos="fade-right">
            <span className="badge badge-soft rounded-pill px-3 py-2">{hero.eyebrow}</span>

            <h1 className="hero-title mt-3">
              <span>Connecting Design</span>
              <span>Possibilities Creating</span>
            </h1>

            <p className="lead text-muted">{hero.subtitle}</p>

            <div className="d-flex gap-3 mt-3">
              <a className="btn btn-gradient px-3 py-2 rounded-3" href={hero.ctaPrimary.href}>
                {hero.ctaPrimary.label}
              </a>
              <a className="btn btn-outline-primary px-3 py-2 rounded-3" href={hero.ctaSecondary.href}>
                {hero.ctaSecondary.label}
              </a>
            </div>

            <div className="d-flex gap-4 align-items-center flex-wrap mt-4">
              {hero.logos.map((src, i) => (
                <img key={i} src={src} alt="logo" height="24" style={{ opacity: 0.7 }} />
              ))}
            </div>
          </div>

      
          <div className="col-lg-6" data-aos="fade-left">
            <div className="hero-right d-grid gap-3">
              <div className="hero-frame">
             
              </div>

           
              <div className="glass-panel">
                <div className="bubble bubble-sm">What can you do for me?</div>
                <div className="bubble bubble-md dark">
                  I can answer questions, provide information &amp; solve problems.
                </div>
                <div className="bubble bubble-sm">How does AI work?</div>

                <p className="text-muted mt-3 mb-3">
                  It is a long established fact that a reader will be distracted by the
                  readable content of a page when looking at its layout.
                </p>

                <a href={hero.ctaSecondary.href} className="btn learn-more">
                  Learn More
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
