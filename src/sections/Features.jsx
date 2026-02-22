import { features } from "../data/site";
import * as Icons from "react-icons/fi";

export default function Features(){
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Powerful features</h2>
       
        </div>
        <div className="row g-4">
          {features.map((f, i)=>{
            const Icon = Icons[f.icon] ?? Icons.FiBox;
            return (
              <div className="col-md-6 col-lg-3" key={i} data-aos="fade-up" data-aos-delay={i*80}>
                <div className="card card-feature h-100 p-4">
                  <div className="d-inline-flex rounded-3 p-2 mb-2">
                    <Icon size={22}/>
                  </div>
                  <h5 className="mb-2">{f.title}</h5>
                  <p className="text-muted mb-0">{f.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
