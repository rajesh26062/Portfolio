"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Rajesh Talks", href: "/rajesh-talks" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const items = links.map(({ label, href }) => (
    <Link key={href} href={href} onClick={() => setOpen(false)}
      aria-current={pathname === href || (href === "/work" && pathname.startsWith("/work/")) ? "page" : undefined}>
      {label}{href === "/contact" && <ArrowUpRight size={17} aria-hidden />}
    </Link>
  ));

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      // WebKit can blur the toggle with a null target before the link click.
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="container header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden />Rajesh<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{items}</nav>
        <button className="menu-toggle" ref={toggle} type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation" aria-expanded={open}
          onClick={() => setOpen(value => !value)}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>{items}</nav>
    </header>
  );
}
