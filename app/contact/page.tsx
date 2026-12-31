import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import Illustration from "@/components/Illustration";
import { githubProfile, publicLinks } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rajesh about software QA and website development.",
};

const contactEmail = "rajeshkishorchaudhary26@gmail.com";

export default function Contact() {
  return (
    <div className="container page-shell contact-shell">
      <div className="split-intro">
        <div className="page-intro">
          <p className="eyebrow">Comms console</p>
          <h1>Let’s <em>talk.</em></h1>
          <p>Hiring for a QA role or planning a website? Tell me what you’re working on and where you’d like help.</p>
          <a className="email-link" href={`mailto:${contactEmail}`}>
            <Mail size={22} aria-hidden /><span className="sr-only">Contact email </span>
            <span>{contactEmail}</span><ArrowUpRight size={21} aria-hidden />
          </a>
          <p className="contact-note">Opens your email app. You can also copy the address.</p>
          <a className="button button-secondary resume-download" href="/Rajesh-Chaudhary.pdf" download>Download résumé (PDF)</a>
        </div>
        <Illustration subject="contact" />
      </div>
      <nav className="professional" aria-label="Professional profiles">
        {[[githubProfile,"GitHub","Project source"],[publicLinks.linkedin,"LinkedIn","Professional profile"],[publicLinks.upwork,"Upwork","Freelance inquiries"]].map(([url,title,note]) =>
          <a className="contact-card" key={url} href={url} target="_blank" rel="noopener noreferrer">
            <span><strong>{title}</strong><small>{note}</small></span><ArrowUpRight size={22} aria-hidden />
          </a>)}
      </nav>
    </div>
  );
}
