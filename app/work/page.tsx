import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Work",
  description: "Three software and QA case studies with linked repositories, test evidence and CI results.",
};

export default function Projects() {
  return (
    <div className="container page-shell">
      <div className="page-intro">
        <p className="eyebrow">Evidence terminal</p>
        <h1>Completed <em>missions.</em></h1>
        <p>Three software projects, from a desktop attendance app to a REST API. Follow the source, the checks and the limits of each result.</p>
      </div>
      <section aria-labelledby="case-studies-heading">
        <h2 id="case-studies-heading" className="sr-only">Case studies</h2>
        <div className="projects-page-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} detailed />)}</div>
      </section>
    </div>
  );
}
