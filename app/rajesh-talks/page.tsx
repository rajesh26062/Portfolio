import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, AtSign } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/BrandIcons";
import Illustration from "@/components/Illustration";
import { publicLinks } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Rajesh Talks",
  description: "Find Rajesh Talks on Instagram, YouTube and Threads.",
};

const brandEmail = "rajeshtalks26@gmail.com";

const channels = [
  { name: "Instagram", icon: InstagramIcon, href: publicLinks.instagram, handle: "@_rajeshtalks_" },
  { name: "YouTube", icon: YoutubeIcon, href: publicLinks.youtube, handle: "@rajeessshhhh" },
  { name: "Threads", icon: AtSign, href: publicLinks.threads, handle: "@_rajeshtalks_" },
];

export default function RajeshTalks() {
  return (
    <section className="container page-shell studio">
      <div className="split-intro">
        <div className="page-intro">
          <p className="eyebrow">Creator studio</p>
          <h1>Rajesh <em>Talks.</em></h1>
          <p>My space beyond software. Follow Rajesh Talks on your platform of choice.</p>
          <p>For brand collaborations only</p>
          <a className="email-link" href={`mailto:${brandEmail}`}>
            <span>{brandEmail}</span><ArrowUpRight size={21} aria-hidden />
          </a>
        </div>
        <Illustration subject="talks" />
      </div>
      <div className="channels">
        {channels.map(({name, icon: Icon, href, handle}) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer">
            <Icon width={30} height={30} aria-hidden />
            <strong><span className="sr-only">Rajesh Talks on </span>{name}</strong>
            <span>{handle}</span>
            <ArrowUpRight size={26} aria-hidden />
          </a>
        ))}
      </div>
      <h2 className="short-title">Top Instagram Reels</h2>
      <div className="shorts reels">
        {[
          ["DUWHtK3iCSK", "Colleagues ≠ Friends", "11.8 lakh views"],
          ["DXCvEd1iAYJ", "Mental Peace >>> SALARY", "5.6 lakh views"],
          ["DV3whLZCCPV", "Self-Respect >>> Salary", "5.1 lakh views"],
        ].map(([id, title, views]) => (
          <a key={id} href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener noreferrer">
            <Image unoptimized src={`/${id}.jpg`} width={361} height={640} alt="" />
            <strong>{title} <ArrowUpRight size={16} aria-hidden /></strong>
            <span>{views}</span>
          </a>
        ))}
      </div>
      <h2 className="short-title">YouTube Shorts</h2>
      <div className="shorts">
        {[
          ["BXYjPuAF9Tw", "AI is replacing Devs"],
          ["-8O8P98xWx0", "Comment Free for the tool !"],
          ["2KwswXqC-a8", "Manager Nahi, MICRO-Manager Hai 🐍"],
        ].map(([id, title]) => (
          <a key={id} href={`https://www.youtube.com/shorts/${id}`} target="_blank" rel="noopener noreferrer">
            <Image unoptimized src={`/${id}.jpg`} width={480} height={360} alt="" />
            <strong>{title} ↗</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
