export default function CTA(){
  return (
    <section className="section text-center">
      <div className="container" data-aos="zoom-in">
        <div className="p-5 rounded-4">
          <h3 className="text-white mb-2">Ready to ship your AI site?</h3>
          <p className="text-white-50 mb-4">Deploy on Netlify/Vercel in minutes.</p>
         <a
  href="#/contact"
  className="btn"
  style={{
    backgroundColor: "#38aa5c",
    color: "#000000",
    border: "1px solid #3a9b33",
    padding: "8px 18px",
    borderRadius: "6px",
    transition: "all 0.3s ease"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "#22c55e";
    e.currentTarget.style.color = "#ffffff";
    e.currentTarget.style.borderColor = "#22c55e";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "#46a853";
    e.currentTarget.style.color = "#000000";
    e.currentTarget.style.borderColor = "#81d59c";
  }}
>
  Get Started
</a>

        </div>
      </div>
    </section>
  );
}
