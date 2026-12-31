import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { githubProfile } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="eyebrow">Rajesh / QA engineering</p>
          <p className="footer-line">Build clearly. Test carefully. Show the evidence.</p>
        </div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/rajesh-talks">Rajesh Talks</Link>
          <Link href="/contact">Contact</Link>
          <a href={githubProfile} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
