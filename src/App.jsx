import { Routes, Route, NavLink } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Projects from "./pages/Projects.jsx";
import Services from "./pages/Service.jsx";
import Blog from "./pages/Blog.jsx";
import SolutionDetails from "./pages/SolutionDetails.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import Features from "./pages/features.jsx";



export default function App(){
  useEffect(()=>{ AOS.init({ once:true, duration:700, offset:80 }); },[]);
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top navbar-blur">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#/">Ns Tech<span className="text-primary">.</span></a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nfNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nfNav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/services">Services</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/projects">Projects</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/blog">Blog</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
              <li className="nav-item ms-lg-3">
              <a href="#/contact" className="btn btn-gradient px-3 py-2 rounded-3">Get Started</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

     <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/blog" element={<Blog/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/solutions/:slug" element={<SolutionDetails/>} />
          <Route path="/projects/:slug" element={<ProjectDetails/>} />
          <Route path="/blog-details/:id" element={<BlogDetails />} />
  <Route path="/features" element={<Features />} />
        </Routes>
      </main>

  
    
      <footer className="mt-5 pt-5 text-white" style={{ background: "#0b0f14", borderTop: "1px solid rgba(255,255,255,.06)" }}>
  <div className="container">
    <div className="row g-4 g-lg-5 align-items-start">
      
      <div className="col-lg-4">
        <div className="d-flex align-items-center gap-2 mb-3">
    
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: 38, height: 38, background: "rgba(34,197,94,.15)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </span>
          <span className="fs-4 fw-bold">Ns Tech</span>
        </div>
     
      </div>

   
      <div className="col-6 col-lg-2" style={{ borderLeft: "1px solid rgba(34,197,94,.25)" }}>
        <div className="ps-3">
          <h6 className="mb-3">Our Services</h6>
          <ul className="list-unstyled mb-0 small">
            <li className="mb-2"><a className="text-decoration-none" href="#/solutions/tech-support" style={{ color: "#fff", opacity: .85 }}>Web develop</a></li>
            <li className="mb-2"><a className="text-decoration-none" href="#/solutions/software-develop" style={{ color: "#fff", opacity: .85 }}>Software develop</a></li>
            <li className="mb-2"><a className="text-decoration-none" href="#/solutions/mobile-develop" style={{ color: "#fff", opacity: .85 }}>App develop</a></li>
            <li className="mb-2"><a className="text-decoration-none" href="#/solutions/web-optimize" style={{ color: "#fff", opacity: .85 }}>SEO</a></li>
          
          </ul>
        </div>
      </div>

     
      <div className="col-6 col-lg-3" style={{ borderLeft: "1px solid rgba(34,197,94,.25)" }}>
        <div className="ps-3">
          <h6 className="mb-3">Address</h6>
          <ul className="list-unstyled mb-0 small">
        <li className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 mb-2">
  <svg
    className="flex-shrink-0"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#22c55e"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 3.08 4.18 2 2 0 0 1 5.11 2h3A2 2 0 0 1 10 3.72c.12.81.3 1.6.54 2.36a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.72-.72a2 2 0 0 1 2.11-.45c.76.24 1.55.42 2.36.54A2 2 0 0 1 22 16.92z"></path>
  </svg>

<a
  href="tel:+923290887558"
  className="btn btn-sm d-inline-flex align-items-center gap-2 text-decoration-none"
  aria-label="Call +92 329 088 7558"
  style={{
    color: "#ffffff",
    border: "1px solid #ffffff",
    padding: "6px 12px",
    borderRadius: "6px",
    transition: "all 0.3s ease"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22c55e";
    e.currentTarget.style.borderColor = "#22c55e";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "#ffffff";
    e.currentTarget.style.borderColor = "#ffffff";
  }}
>
  <span className="d-none d-sm-inline">Call</span>
  <span dir="ltr">+92&nbsp;329&nbsp;088&nbsp;7558</span>
</a>


</li>

     <li className="d-flex gap-3 align-items-start mb-3">
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#22c55e"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mt-1 flex-shrink-0"
    aria-hidden="true"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>

  <a
    href="mailto:ahmad_shah7811@yahoo.com"
    className="text-decoration-none lh-sm"
    style={{
      color: "#ffffff",
      borderBottom: "1px solid transparent",
      transition: "all 0.3s ease",
      overflowWrap: "anywhere",
      paddingBottom: "2px"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = "#22c55e";
      e.currentTarget.style.borderBottom = "1px solid #22c55e";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = "#ffffff";
      e.currentTarget.style.borderBottom = "1px solid transparent";
    }}
  >
    ahmad_shah7811@yahoo.com
  </a>
</li>

<li className="d-flex gap-3 align-items-start">
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#22c55e"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mt-1 flex-shrink-0"
  >
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>

  <div>
    <div className="mb-3">
      <strong className="text-white">Dubai</strong>
      <p className="mb-0 text-muted">
        Office 1203, Al Shafar Tower 1<br />
        Al Barsha Heights<br />
        Dubai, United Arab Emirates
      </p>
    </div>

    <div>
      <strong className="text-white">USA</strong>
      <p className="mb-0 text-muted">
        Woodbridge Township<br />
        1 Main Street<br />
        Woodbridge, NJ 07095<br />
        United States
      </p>
    </div>
  </div>
</li>


          </ul>
        </div>
      </div>

   
      <div className="col-lg-3" style={{ borderLeft: "1px solid rgba(34,197,94,.25)" }}>
        <div className="ps-3">
          <h6 className="mb-3">Get Free Estimate</h6>
          <form className="d-flex mb-3" onSubmit={(e)=>e.preventDefault()}>
            <input
              type="email"
              placeholder="Email here"
              className="form-control"
              style={{
                background: "#161b22",
                color: "#fff",
                borderColor: "#2a2f3a",
                height: 44
              }}
            />
            <button
              className="btn ms-2"
              style={{
                background: "#22c55e",
                color: "#0b0f14",
                fontWeight: 600,
                height: 44,
                paddingInline: 14
              }}
              aria-label="Subscribe"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0b0f14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>

             <div className="d-flex align-items-center gap-3">
          
            <a href="https://facebook.com/ahmad7811/" target="_blank" rel="noreferrer" className="d-inline-flex align-items-center justify-content-center rounded-circle"
               style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,.2)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.64l.36-4H14V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://twitter.com/syedAhmed175484" target="_blank" rel="noreferrer" className="d-inline-flex align-items-center justify-content-center rounded-circle"
               style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,.2)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="https://linkedin.com/in/syed-ahmed-628a58274/" target="_blank" rel="noreferrer" className="d-inline-flex align-items-center justify-content-center rounded-circle"
               style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,.2)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4"></path>
              </svg>
            </a>
            <a href="https://instagram.com/syed_ahmad_shah68933" target="_blank" rel="noreferrer" className="d-inline-flex align-items-center justify-content-center rounded-circle"
               style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,.2)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.5" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

  
   <div
  className="d-flex flex-wrap justify-content-between align-items-center pt-4 mt-4 pb-4 pb-lg-5"
  style={{ borderTop: "1px solid rgba(255,255,255,.06)" }}
>
  <p className="mb-2 mb-lg-0 small" style={{ opacity: .8 }}>
    © Ns Tech 2020 | All Rights Reserved
  </p>
  <ul className="list-inline mb-0 small">
    <li className="list-inline-item me-3"><a className="text-decoration-none" href="#/" style={{ color: "#fff", opacity: .8 }}>Terms &amp; Condition</a></li>
    <li className="list-inline-item me-3"><a className="text-decoration-none" href="#/" style={{ color: "#fff", opacity: .8 }}>Privacy Policy</a></li>
    <li className="list-inline-item"><a className="text-decoration-none" href="#/contact" style={{ color: "#fff", opacity: .8 }}>Contact Us</a></li>
  </ul>
</div>
  </div>


  <a href="#"
     className="position-fixed d-inline-flex align-items-center justify-content-center rounded-circle"
     style={{
       width: 46, height: 46, right: 20, bottom: 20,
       background: "rgba(34,197,94,1)", color: "#0b0f14",
       boxShadow: "0 8px 24px rgba(34,197,94,.35)"
     }}
     aria-label="Back to top"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0b0f14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  </a>
</footer>

    
</>
  );
}


   