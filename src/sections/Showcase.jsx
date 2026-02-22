import * as Icons from "react-icons/fi";

export default function Showcase() {
const blocks = [
  {
    tag: "About Us",
    title: "Redefining Technology Beyond the Device",
    text:
      "At the heart of everything we build is innovation. We don’t just create digital products we shape experiences that combine intelligence, creativity, and future-ready thinking.",
    bullets: [
      { icon: "FiCalendar", label: "Established in Innovation" },
      { icon: "FiCpu", label: "Driven by Vision" },
    ],
    img: "/images/ai-panther.jpg", 
    imgAlt: "Futuristic AI panther artwork",
    imgSide: "right",
  },
  {
    tag: "Features",
    title: "The Future Begins with AI-Driven Experiences",
    text:
      "From automated systems to intelligent user interfaces, we use AI to push boundaries and deliver high-performing digital solutions tailored to your business needs.",
    bullets: [
      { icon: "FiBookOpen", label: "Smart Design & Architecture" },
      { icon: "FiTarget", label: "AI-Powered Performance" },
    ],
    img: "/images/ai-girl.jpg", 
    imgAlt: "AI-inspired surreal girl art symbolizing digital creativity",
    imgSide: "left",
  },
];

  return (
    <section className="section showcase-wrap">
      <div className="container">
        {blocks.map((b, i) => {
          const Text = (
            <div className="col-lg-7" data-aos={b.imgSide === "right" ? "fade-right" : "fade-left"}>
              <span className="badge badge-soft rounded-pill px-3 py-2">{b.tag}</span>
              <h2 className="showcase-title mt-3">{b.title}</h2>
              <p className="text-muted">{b.text}</p>

              <div className="d-flex gap-4 flex-wrap mt-3">
                {b.bullets.map(({ icon, label }, k) => {
                  const Ico = Icons[icon] ?? Icons.FiBox;
                  return (
                    <div key={k} className="d-flex align-items-center gap-2 showcase-chip">
                      <Ico />
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );

          const Image = (
            <div className="col-lg-5" data-aos={b.imgSide === "right" ? "fade-left" : "fade-right"}>
              <div className="img-frame">
                <img src={b.img} alt={b.imgAlt} className="img-fluid rounded-4" />
              </div>
            </div>
          );

          return (
            <div className="row align-items-center gy-4 mb-5" key={i}>
              {b.imgSide === "right" ? (
                <>
                  {Text}
                  {Image}
                </>
              ) : (
                <>
                  {Image}
                  {Text}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
