import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, skills } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "About & QA Experience",
  description: "How Rajesh approaches software QA, automation and evidence-based project work.",
};

export default function About() {
  return (
    <div className="container page-shell">
      <div className="split-intro">
        <div className="page-intro">
          <p className="eyebrow">Career archive</p>
          <h1>Rajesh Kishor <em>Chaudhary.</em></h1>
          <p>I’m a Software QA Tester and Web Developer based in Badlapur, Maharashtra. My work spans QA, product analysis, partnerships and web development.</p>
          <a className="button button-secondary resume-download" href="/Rajesh-Chaudhary.pdf" download>Download résumé (PDF)</a>
        </div>
        <div className="archive-art">
          <Image unoptimized src="/rajesh.webp" alt="Rajesh Kishor Chaudhary" width={290} height={290} />
          <span aria-hidden="true">QA</span>
        </div>
      </div>
      <div className="editorial-grid">
        <div className="editorial-label"><span>01 / Timeline</span></div>
        <div className="editorial-body">
          <h2>Experience & education</h2>
          <div className="timeline-list">
            <div><span>May 2026 — present</span><div><h3>Zencommerce India</h3><p>Business analysis, QA and product leadership, with partnership responsibilities.</p></div></div>
            <div><span>May 2025 — May 2026</span><div><h3>Word Publishing</h3><p>Vendor Quality Engineer on Adobe C2PA and Content Credentials projects.</p></div></div>
            <div><span>May — July 2024</span><div><h3>Infosys Springboard internship</h3><p>Internship experience in the 2024 learning and delivery period.</p></div></div>
          </div>
          <p><strong>Education:</strong> B.Sc. Computer Science, Smt. CHM College, 2020–2024, CGPA 8.45/10.</p>
        </div>
      </div>
      <div className="editorial-grid">
        <div className="editorial-label"><span>02 / Approach</span></div>
        <div className="editorial-body">
          <h2>QA starts with the risk.</h2>
          <p>I begin with the user flow and the failure it could cause. That shapes the test layer: an isolated function check, an API integration test, a browser flow or a supervised device check. I keep synthetic fixtures separate from real records and distinguish automated results from human observations.</p>
          <div className="principle-list">
            <div><span>01</span><div><h3>Define the contract</h3><p>Write down expected behavior, validation and failure states before calling a test complete.</p></div></div>
            <div><span>02</span><div><h3>Verify at the right layer</h3><p>Use backend, API and browser checks where each gives useful evidence.</p></div></div>
            <div><span>03</span><div><h3>Report the limit</h3><p>A passing suite is evidence for its scope. Device, security and production claims need their own verification.</p></div></div>
          </div>
        </div>
      </div>
      <div className="editorial-grid">
        <div className="editorial-label"><span>03 / Published evidence</span></div>
        <div className="editorial-body">
          <h2>Three different QA surfaces.</h2>
          <div className="about-projects">{projects.map((project) => <Link href={`/work/${project.slug}`} key={project.slug}><span>{project.number}</span><strong>{project.title}</strong><ArrowUpRight size={19} aria-hidden="true" /></Link>)}</div>
        </div>
      </div>
      <div className="editorial-grid">
        <div className="editorial-label"><span>04 / Skills</span></div>
        <div className="editorial-body">
          <h2>Working toolkit</h2>
          <p>I use Postman, Jira and TestRail in my professional QA work.</p>
          <div className="resume-skills">{skills.map((group) => <div key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></div>)}</div>
        </div>
      </div>
    </div>
  );
}
