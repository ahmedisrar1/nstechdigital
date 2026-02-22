import { faqs } from "../data/site";
export default function FAQ(){
  return (
    <section className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>FAQ</h2>
        </div>
        <div className="accordion" id="faq">
          {faqs.map((f,i)=>(
            <div className="accordion-item" key={i} data-aos="fade-up" data-aos-delay={i*70}>
              <h2 className="accordion-header">
                <button className={"accordion-button "+(i!==0?"collapsed":"")} type="button" data-bs-toggle="collapse" data-bs-target={`#faq-${i}`}>
                  {f.q}
                </button>
              </h2>
              <div id={`faq-${i}`} className={"accordion-collapse collapse "+(i===0?"show":"")} data-bs-parent="#faq">
                <div className="accordion-body">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
