import * as Icons from "react-icons/fi";
export default function About(){
 const blocks = [
    {
      tag: "About Us",
   title: "Grow Faster with Organic SEO Success",
text:
  "In today’s digital-first world, customers search online before making decisions. SEO is the most powerful and cost-effective way to position your business where your audience is looking. Organic SEO builds long-term visibility, trust, and recognition — without relying solely on paid advertising. When a business ranks on the first page of Google, it gains credibility, authority, and increased customer engagement. For example, our client Seven Yachts – Yacht Rental Dubai experienced strong growth in both website traffic and bookings through consistent professional SEO strategies. Unlike paid ads, organic SEO delivers lasting results, bringing the right audience already searching for your services.",

      bullets: [
  { icon: "FiTrendingUp", label: "Long-Term Growth" },
  { icon: "FiUsers", label: "Right Audience Targeting" },
  { icon: "FiGlobe", label: "Global Market Reach" },
  { icon: "FiShield", label: "Brand Credibility & Trust" },
],

      img: "/images/ai-panther.jpg", 
      imgAlt: "Neon panther AI art",
      imgSide: "right",
    },
   {
  tag: "Features",
  title: "Powerful SEO Strategies That Drive Real Results",
  text:
    "Search Engine Optimization (SEO) is one of the strongest and most effective methods of website promotion. By securing and maintaining top rankings across major search engines such as Google, Bing, Yahoo, and Yandex, your business gains high visibility, consistent customer interest, and long-term market presence. Our SEO approach focuses on proven techniques that increase targeted traffic and elevate your brand authority online.",
  bullets: [
    { icon: "FiSearch", label: "Keyword Research & Competitor Analysis" },
    { icon: "FiLink", label: "Backlink Strategy & Authority Building" },
    { icon: "FiEdit3", label: "SEO Copywriting & Meta Tag Optimization" },
    { icon: "FiTrendingUp", label: "Website Audits & Performance Improvement" },
  ],

      img: "/images/ai-girl.jpg", 
      imgAlt: "Surreal AI girl artwork",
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

         <div className="row justify-content-center mt-5">
          <div className="col-lg-10 text-center" data-aos="fade-up">
            <h2 className="showcase-title">About Us</h2>
            <p className="text-muted mt-3">
              At <strong>SEO Dubai Developer</strong>, we are a trusted and experienced Online Marketing Agency in the UAE,
              dedicated to helping brands grow, rank, and dominate in the digital space. We specialize in
              <strong> Search Engine Optimization (SEO Dubai)</strong>, <strong>Custom Web Design</strong>, and
              <strong> Social Media Marketing & Management (SMM)</strong>, delivering high-impact strategies that empower businesses
              to compete fiercely in today’s fast-evolving online market.
              <br /><br />
              Effective advertising goes beyond visibility it’s about capturing the right audience, inspiring genuine interest,
              and shaping strong brand influence. Our creative approach ensures your message is not just seen, but felt and remembered.
              <br /><br />
              With seven branches across the <strong>UAE, United Kingdom, Russia, and Kyrgyzstan</strong>, we proudly serve both
              local and international markets in <strong>English, Arabic, and Russian</strong> speaking environments.
              <br /><br />
              We produce meaningful, memorable, and results-driven digital experiences. Our goal is not just to build your presence,
              but to transform your brand into a recognized and trusted industry leader.
            </p>
          </div>
        </div>


      </div>
    </section>
  );
}
