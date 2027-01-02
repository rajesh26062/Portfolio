import Link from "next/link";

export const metadata = { title: { absolute: "Page not found | Rajesh Chaudhary" } };

export default function NotFound() {
  return (
    <section className="container page-shell">
      <div className="page-intro">
        <p className="eyebrow">QA Lab / 404</p>
        <h1>Page <em>not found.</em></h1>
        <p>This link doesn’t lead to a station. Explore the lab or browse the case studies.</p>
      </div>
      <div className="button-row">
        <Link className="button button-primary" href="/">Back to the lab</Link>
        <Link className="button button-secondary" href="/work">View work</Link>
      </div>
    </section>
  );
}
