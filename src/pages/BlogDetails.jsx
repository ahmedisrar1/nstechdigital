import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import * as Fi from "react-icons/fi";
import { posts } from "../data/blog";

function formatDate(iso) {
  const d = new Date(iso);
  const day = d.getDate();
  const mon = d.toLocaleString("en-US", { month: "short" });
  return `${day}${mon}`;
}

export default function BlogDetails() {
  const { id } = useParams();
  const pid = Number(id);
  const post = posts.find((p) => p.id === pid);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Blog`;
      const meta =
        document.querySelector('meta[name="description"]') ||
        Object.assign(document.head.appendChild(document.createElement("meta")), {
          name: "description",
        });
      meta.setAttribute("content", (post.excerpt || "").slice(0, 160));
      window.scrollTo(0, 0);
    }
  }, [post]);

  if (!post) {
    return (
      <section className="section">
        <div className="container text-center">
          <h2>Post not found</h2>
          <Link to="/blog" className="btn btn-outline-secondary mt-2">
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  // Sidebar / lists
  const recent = posts.filter((p) => p.id !== post.id).slice(0, 3);

  // “In brief” bullets (use post.bullets if you add it in your data; fallback to excerpt)
  const brief = post.bullets && post.bullets.length ? post.bullets : [post.excerpt];

  // Share links
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const share = {
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`,
    li: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    fb: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  };

  // Tiny “related” (2 different posts)
  const related = useMemo(
    () => posts.filter((p) => p.id !== post.id).slice(0, 2),
    [post.id]
  );

  // Demo comments (static)
  const [comments, setComments] = useState([
    {
      name: "Avery James",
      avatar: "/images/app.webp",
      date: "14 Aug 2023, 2:00 AM",
      text:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    },
    {
      name: "Jack David",
      avatar: "/images/ai.webp",
      date: "14 Aug 2023, 2:00 AM",
      text:
        "Great overview—would love to see a deeper dive on the rollout plan for governance.",
    },
  ]);

  const onAddComment = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name")?.toString().trim();
    const email = fd.get("email")?.toString().trim();
    const phone = fd.get("phone")?.toString().trim();
    const website = fd.get("website")?.toString().trim();
    const text = fd.get("comment")?.toString().trim();
    if (!name || !email || !text) return alert("Please fill in name, email and comment.");
    setComments((prev) => [
      { name, avatar: "/images/app.webp", date: "Just now", text },
      ...prev,
    ]);
    e.currentTarget.reset();
  };

  
  const author = {
    name: post.author || "Editor",
    role: "Staff Writer",
    avatar: "/images/ming.webp",
    bio:
      "Writes about engineering practices, product velocity, and practical AI adoption. Passionate about great DX and measurable outcomes.",
    socials: {
      x: "https://x.com/",
      fb: "https://facebook.com/",
      li: "https://linkedin.com/",
      ig: "https://instagram.com/",
    },
  };

  return (
    <section className="section">
      <div className="container">
        {/* Hero */}
        <div className="bd-hero mb-4" data-aos="fade-up">
          <img src={post.image} alt={post.title} className="w-100 h-100 object-fit-cover" />
          <div className="bd-hero__overlay" />
          <div className="bd-hero__content">
            <span className="badge badge-soft rounded-pill px-3 py-2 me-2">
              {formatDate(post.date)}
            </span>
            <span className="badge badge-soft rounded-pill px-3 py-2">
              {post.minutes} min read
            </span>
            <h1 className="text-white fw-bold mt-3 mb-0">{post.title}</h1>
            <div className="text-muted small mt-2 d-flex align-items-center gap-3">
              <span>
                <Fi.FiUser className="text-success me-1" /> {post.author}
              </span>
              <span>
                <Fi.FiTag className="text-success me-1" /> {post.tags?.join(", ")}
              </span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* LEFT */}
          <div className="col-lg-8" data-aos="fade-up">
            {/* In brief */}
            <article className="bd-card p-4 p-lg-5 mb-3">
              <h5 className="text-white mb-2">In brief</h5>
              <ul className="mb-0 text-muted">
                {brief.map((b, i) => (
                  <li key={i} className="mb-1">{b}</li>
                ))}
              </ul>
            </article>

            {/* Main content */}
            <article className="bd-card p-4 p-lg-5">
              {post.content?.map((para, i) => (
                <p key={i} className="text-muted">{para}</p>
              ))}

              {/* Pull quote */}
              <blockquote className="bd-quote my-4">
                <Fi.FiMessageSquare className="text-success me-2" />
                Build the smallest useful thing, measure impact, then compound.
              </blockquote>

              {/* Tags + Share */}
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-4">
                <div className="d-flex flex-wrap gap-2">
                  {post.tags?.map((t) => (
                    <span key={t} className="badge rounded-pill bg-dark border border-success-subtle">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="bd-share d-flex align-items-center gap-2">
                  <span className="text-muted small me-1">Share:</span>
                  <a href={share.x} target="_blank" rel="noreferrer" className="bd-share__btn">
                    <Fi.FiTwitter />
                  </a>
                  <a href={share.li} target="_blank" rel="noreferrer" className="bd-share__btn">
                    <Fi.FiLinkedin />
                  </a>
                  <a href={share.fb} target="_blank" rel="noreferrer" className="bd-share__btn">
                    <Fi.FiFacebook />
                  </a>
                </div>
              </div>
            </article>

            {/* Author box */}
            <article className="bd-author p-4 p-lg-5 mt-3">
              <div className="d-flex flex-column flex-sm-row align-items-center gap-3">
                <img
                  src={author.avatar}
                  alt={author.name}
                  width="84"
                  height="84"
                  className="rounded-3 border"
                  style={{ objectFit: "cover" }}
                />
                <div>
                  <h6 className="text-white mb-0">{author.name}</h6>
                  <div className="text-muted small">{author.role}</div>
                  <p className="text-muted mt-2 mb-2">{author.bio}</p>
                  <div className="d-flex gap-2">
                    <a className="bd-share__btn" href={author.socials.x} target="_blank" rel="noreferrer"><Fi.FiTwitter/></a>
                    <a className="bd-share__btn" href={author.socials.fb} target="_blank" rel="noreferrer"><Fi.FiFacebook/></a>
                    <a className="bd-share__btn" href={author.socials.li} target="_blank" rel="noreferrer"><Fi.FiLinkedin/></a>
                    <a className="bd-share__btn" href={author.socials.ig} target="_blank" rel="noreferrer"><Fi.FiInstagram/></a>
                  </div>
                </div>
              </div>
            </article>

            {/* Related */}
            <div className="row g-3 mt-3">
              {related.map((r) => (
                <div className="col-md-6" key={r.id}>
                  <Link to={`/blog-details/${r.id}`} className="text-decoration-none">
                    <article className="bd-card p-3 h-100">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-100 rounded-3 mb-2"
                        style={{ height: 160, objectFit: "cover" }}
                      />
                      <div className="text-muted small mb-1">
                        {formatDate(r.date)} • {r.minutes} min
                      </div>
                      <h6 className="text-white mb-0">{r.title}</h6>
                    </article>
                  </Link>
                </div>
              ))}
            </div>

            {/* Comments list */}
            <div className="bd-card p-4 p-lg-5 mt-3">
              <h5 className="text-white mb-3">{comments.length} Comments</h5>
              <div className="d-flex flex-column gap-3">
                {comments.map((c, i) => (
                  <div key={i} className="bd-comment p-3 rounded-3">
                    <div className="d-flex gap-3">
                    
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <strong className="text-white">{c.name}</strong>
                          <span className="text-muted small">{c.date}</span>
                        </div>
                        <p className="text-muted mb-0 mt-1">{c.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add comment */}
            <div className="bd-card p-4 p-lg-5 mt-3">
              <h5 className="text-white mb-3">Add a Comment</h5>
              <form className="row g-3" onSubmit={onAddComment}>
                <div className="col-md-6">
                  <input name="name" className="form-control" placeholder="Your name*" required />
                </div>
                <div className="col-md-6">
                  <input name="email" type="email" className="form-control" placeholder="Your email*" required />
                </div>
                <div className="col-md-6">
                  <input name="phone" className="form-control" placeholder="Your phone" />
                </div>
                <div className="col-md-6">
                  <input name="website" className="form-control" placeholder="Your website" />
                </div>
                <div className="col-12">
                  <textarea name="comment" rows="4" className="form-control" placeholder="Start writing comment" required />
                </div>
                <div className="col-12">
                  <button className="btn btn-gradient d-inline-flex align-items-center">
                    Post Comment <Fi.FiArrowRight className="ms-2" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT (sidebar) */}
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="80">
            <aside className="bd-card p-3 mb-3">
              <h6 className="text-white mb-3">Search</h6>
              <div className="input-group">
                <input className="form-control" placeholder="Type and Search" />
                <button className="btn btn-gradient"><Fi.FiSearch/></button>
              </div>
            </aside>

            <aside className="bd-card p-3 mb-3">
              <h6 className="text-white mb-3">Recent posts</h6>
              <div className="d-flex flex-column gap-2">
                {recent.map((r) => (
                  <Link key={r.id} to={`/blog-details/${r.id}`} className="text-decoration-none">
                    <div className="d-flex gap-3 bd-recent">
                      <img src={r.image} alt={r.title} className="bd-recent__thumb" />
                      <div className="small">
                        <div className="text-muted">{formatDate(r.date)} • {r.minutes} min</div>
                        <div className="text-white">{r.title}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </aside>

            <aside className="bd-card p-3">
              <h6 className="text-white mb-3">Tags</h6>
              <div className="d-flex flex-wrap gap-2">
                {(post.tags || ["AI","Apps","Strategy"]).map((t) => (
                  <span key={t} className="badge rounded-pill bg-dark border border-success-subtle">{t}</span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
