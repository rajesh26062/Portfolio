import type { Metadata } from "next";
import { ArrowUpRight, AtSign } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/BrandIcons";
import Illustration from "@/components/Illustration";
import { publicLinks } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Rajesh Talks",
  description: "Find Rajesh Talks on Instagram, YouTube and Threads.",
};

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
    </section>
  );
}
