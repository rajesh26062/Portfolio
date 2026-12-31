import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Lab from "@/components/Lab";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { githubProfile, projects, publicLinks, skills } from "@/data/portfolioData";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-main">
            <p className="eyebrow">Hello, I’m</p>
            <h1>Rajesh<br /><em>Chaudhary<span>.</span></em></h1>
            <p className="role">Software QA Tester <span>&amp;</span> Web Developer</p>
            <p className="hero-description">I build web experiences and test what can go wrong, from a single click to the API behind it.</p>
            <div className="button-row">
              <Link className="button button-primary" href="/work">View Work <ArrowUpRight size={19} aria-hidden /></Link>
              <Link className="button button-secondary" href="/contact"><Mail size={18} aria-hidden /> Hire Me</Link>
            </div>
            <div className="profile-links">
              <a href={githubProfile} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon width={20} aria-hidden /></a>
              <a href={publicLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon width={19} aria-hidden /></a>
              <span><MapPin size={15} aria-hidden />Badlapur, Maharashtra</span>
            </div>
          </div>
          <Lab />
        </div>
      </section>
      <section className="section container" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">Selected work</p><h2>Completed missions</h2></div>
          <Link className="text-link" href="/work">View all work <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
      <section className="section toolkit">
        <div className="container">
          <p className="eyebrow">Working toolkit</p>
          <h2>Tools I use</h2>
          <p>I use Postman, Jira and TestRail in my professional QA work.</p>
          {skills.map((group) => <div className="tool-row" key={group.title}>
            <h3>{group.title}</h3><ul className="tag-list">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>)}
          <Link className="text-link" href="/services">Explore my services <ArrowRight size={17} aria-hidden /></Link>
        </div>
      </section>
    </>
  );
}
