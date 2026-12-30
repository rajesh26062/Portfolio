import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCheck } from "lucide-react";
import type { Project } from "@/data/portfolioData";
import Illustration from "./Illustration";

export default function ProjectCard({ project, detailed = false }: { project: Project; detailed?: boolean }) {
  const path = "/work/" + project.slug;
  const ci = project.evidence.find(({ href }) => href.includes("/actions/runs/"));
  const art = project.number === "01" ? "face" : project.number === "02" ? "auth" : "catalog";
  const image = detailed && project.visual;
  return (
    <article className={`project-card mission-${project.number}`}>
      {image ?
        <a className="project-visual" href={image.sourceHref} target="_blank" rel="noopener noreferrer">
          <Image src={image.src} alt={image.alt} unoptimized fill />
          <span>README screenshot <ArrowUpRight size={14} aria-hidden /></span>
        </a> :
        <div className="project-visual"><Illustration subject={art} /></div>
      }
      <div className="project-copy">
        <div className="project-top">
          <span className="project-number">Mission {project.number}</span>
          {ci && <a className="ci" href={ci.href} target="_blank" rel="noopener noreferrer" aria-label={project.title + " CI passed, view run"}><CheckCheck size={16} aria-hidden /> CI passed</a>}
        </div>
        <h3><Link href={path}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        {detailed && <p className="result">{project.verification[0]}</p>}
        <ul className="tag-list" aria-label="Technologies">{project.stack.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
        <Link className="text-link" href={path}>Read case study <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </article>
  );
}
