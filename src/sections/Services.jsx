import { services } from "../data/site";
export default function Services(){
  return (
    <section className="section alt">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>What we do</h2>

        </div>
        <div className="row g-4">
          {services.map((s, i)=>(
            <div className="col-md-6 col-lg-4" key={i} data-aos="fade-up" data-aos-delay={i*100}>
              <div className="h-100 p-4 card-feature">
                <h5>{s.title}</h5>
                <p className="text-muted">{s.text}</p>
                <ul className="mb-0">
                  {s.points.map((p,idx)=><li key={idx} className="text-muted">{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
