import BlogLatest from "../sections/BlogLatest";

export default function Blog() {
  const posts = [
    { title: "Bootstrapping a React theme with Vite", date: "Oct 2025", excerpt: "Set up routing, theming, and sections fast." },
    { title: "POS architecture notes", date: "Sep 2025", excerpt: "Items, sizes, deals, branches, and logs." },
    { title: "Stripe + PayPal subs with PHP", date: "Aug 2025", excerpt: "Return URLs, toasts, DB storage, and webhooks." },
  ];

  return (
    <section className="section">
    
      <BlogLatest />
    </section>
  );
}
