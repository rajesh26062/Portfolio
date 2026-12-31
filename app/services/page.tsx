import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { publicLinks } from "@/data/portfolioData";
import Illustration from "@/components/Illustration";

export const metadata: Metadata = {
  title: "Services",
  description: "QA and Web Development service areas, with scope discussed directly.",
};

const services = [
  {
    number: "01",
    title: "QA testing",
    rates: ["Manual + API testing starting from ₹500/hour", "Test automation (Playwright) starting from ₹600/hour"],
    description: "Manual, API and AI-assisted QA testing shaped around a defined product risk and a clear execution record.",
    work: ["Manual test cases and exploratory checks", "API and browser workflow verification", "AI-assisted checks labelled by execution method", "Readable defect and verification reports"],
  },
  {
    number: "02",
    title: "Website development",
    rates: ["Website development starting from ₹25,000 per project"],
    description: "Responsive web interfaces with attention to semantics, accessibility and maintainable implementation.",
    work: ["Page structure and responsive layouts", "Frontend implementation and integration", "Navigation, accessibility and release checks"],
  },
];

export default function Services() {
  return (
    <div className="container page-shell">
      <div className="page-intro"><p className="eyebrow">Dev workbench</p><h1>QA &amp; <em>web development.</em></h1><p>Bring a workflow to test or a website to build. We’ll agree on the scope and what you’ll receive.</p></div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <Illustration subject={service.number === "01" ? "testing" : "web"} />
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            {service.rates.map(rate => <p className="rate" key={rate}>{rate}</p>)}
            <ul>{service.work.map((item) => <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className="quote">Final quote depends on scope, confirmed before work starts.</p>
      <div className="service-followup">
        <Link className="button button-primary" href="/contact">Discuss a project <ArrowUpRight size={18} aria-hidden /></Link>
        <a className="text-link" href={publicLinks.upwork} target="_blank" rel="noopener noreferrer">Upwork starting from $15/hour <ArrowUpRight size={16} aria-hidden /></a>
        <Link className="text-link" href="/work">Explore case studies <ArrowUpRight size={16} aria-hidden /></Link>
      </div>
    </div>
  );
}
