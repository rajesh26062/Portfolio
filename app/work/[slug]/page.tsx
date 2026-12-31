import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolioData";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="container case-shell">
      <Link className="back-link" href="/work"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className="case-hero">
        <p className="eyebrow">Case study {project.number} / 03</p>
        <h1>{project.title}</h1>
        <p className="case-lede">{project.summary}</p>
        <div className="case-meta"><span>{project.eyebrow}</span><a href={project.repo} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </header>
      <div className="case-body">
        <aside className="case-sidebar">
          <div><h2>Stack</h2><ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h2>QA focus</h2><ul>{project.focus.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </aside>
        <div className="case-content">
          {project.visual && (
            <figure className="case-visual">
              <Image src={project.visual.src} alt={project.visual.alt} loading="eager" fetchPriority="high" unoptimized
                width={project.number === "01" ? 2560 : 1280}
                height={project.number === "01" ? 1290 : 800} />
              <figcaption><a href={project.visual.sourceHref} target="_blank" rel="noopener noreferrer">View original project evidence <ArrowUpRight size={14} aria-hidden="true" /></a></figcaption>
            </figure>
          )}
          <section><span className="case-section-number">01 / Context</span><h2>What needed checking</h2><p>{project.context}</p></section>
          <section><span className="case-section-number">02 / Method</span><h2>How the work was verified</h2><ul className="case-list">{project.approach.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><span className="case-section-number">03 / Results</span><h2>What the evidence shows</h2><ul className="case-list">{project.verification.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="boundary-section"><span className="case-section-number">04 / Limits</span><h2>What this does not prove</h2><ul className="case-list">{project.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><span className="case-section-number">05 / Sources</span><h2>Inspect the record</h2><div className="evidence-list">{project.evidence.map((item) => <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}</div></section>
        </div>
      </div>
      <div className="case-end"><Link className="button button-secondary" href="/work"><ArrowLeft size={16} aria-hidden="true" /> All case studies</Link></div>
    </article>
  );
}
