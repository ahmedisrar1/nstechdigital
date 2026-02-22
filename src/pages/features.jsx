import * as Icons from "react-icons/fi";

export default function Features() {
  const blocks = [
    {
      tag: "Core Feature",
      title: "Data-Driven SEO Strategies",
     text:
  "Search Engine Optimization (SEO) is most effective when driven by accurate data and strategic planning. Our process begins with deep keyword research to identify high-value search terms your ideal customers are already searching for. We then analyze competitors, evaluate search volume, difficulty, user intent, and positioning opportunities. By mapping out the right keywords and SERP patterns, we build an SEO strategy that is designed to secure and maintain top rankings across major search engines like Google, Bing, Yahoo, and Yandex. This approach ensures sustainable growth in targeted organic traffic and helps your website become a reliable source of information and authority in your market.",

      bullets: [
        { icon: "FiSearch", label: "Keyword Research & SERP Mapping" },
        { icon: "FiBarChart2", label: "Competitor & Market Analysis" },
        { icon: "FiTarget", label: "High-Intent Audience Targeting" },
      ],
      img: "/images/1.png",
      imgAlt: "SEO analytics dashboard",
      imgSide: "right",
    },
    {
      tag: "Optimization",
      title: "On-Page & Technical SEO Excellence",
     text:
  "Achieving strong search rankings requires more than just keywords — your website must be technically sound, structured properly, and fully optimized for search engine crawlers and users. We implement comprehensive on-page SEO improvements including meta tags optimization, schema markup, internal linking, URL structure refinement, responsive layout adjustments, and content readability enhancements. On the technical side, we perform website SEO audits, monitor status codes, fix indexing issues, optimize XML sitemaps, validate code, improve page load speed, and enhance overall site usability. These refinements strengthen your website’s performance and ensure search engines can easily discover, understand, and rank your content effectively.",

      bullets: [
        { icon: "FiSettings", label: "Technical Website Audits" },
        { icon: "FiLayers", label: "On-Page Structure Optimization" },
        { icon: "FiZap", label: "Speed & Performance Enhancement" },
      ],
      img: "/images/2.png",
      imgAlt: "Technical optimization layout",
      imgSide: "left",
    },
    {
      tag: "Authority Growth",
      title: "Quality Backlinks & Off-Page Signals",
     text:
  "Authority is one of the most important ranking factors in SEO. To build strong domain trust, we implement strategic backlink campaigns that focus on acquiring high-quality, relevant links instead of low-value spam sources. Our backlink strategy involves outreach to respected websites, partnership placements, digital PR campaigns, directory refinement, brand mention monitoring, and authority signal optimization. We also enhance your off-page presence by improving social proof, citation accuracy, and business listings. As these signals strengthen, search engines view your website as more credible, improving ranking stability and helping you maintain top positions against competitors.",

      bullets: [
        { icon: "FiLink", label: "Backlink Strategy & Outreach" },
        { icon: "FiShare2", label: "Digital PR & Brand Presence" },
        { icon: "FiShield", label: "Domain Trust & SERP Stability" },
      ],
      img: "/images/3.png",
      imgAlt: "Backlink strategy flow",
      imgSide: "right",
    },
    {
      tag: "Growth",
      title: "Content That Converts & Builds Trust",
     text:
  "Effective SEO requires meaningful and persuasive content that resonates with users while supporting search engine ranking goals. We create SEO-optimized content that communicates value clearly, answers user questions, and encourages conversions. This includes landing page copy, blog strategy and creation, service page structuring, product descriptions, and brand messaging tone development. Our copywriting integrates researched keywords naturally — no keyword stuffing — ensuring both readability and ranking potential. The result is content that improves user engagement, strengthens brand identity, and drives sustained organic growth.",

      bullets: [
        { icon: "FiEdit3", label: "SEO-Optimized Content Writing" },
        { icon: "FiFileText", label: "Landing & Service Page Copy" },
        { icon: "FiFeather", label: "Brand Messaging & Tone" },
      ],
      img: "/images/4.png",
      imgAlt: "Content writing creative work",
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
