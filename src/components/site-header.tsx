"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Orbit, X } from "lucide-react";
import SiteSearch from "@/components/site-search";

const links = [
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Travel styles", href: "/guides" },
  { label: "Travel journal", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-pill page-container">
        <Link href="/" className="brand" aria-label="Galaxy World Travels Services home" onClick={close}>
          <span className="brand-mark"><Orbit size={22} strokeWidth={1.5} /></span>
          <span className="brand-wordmark"><strong>GALAXY WORLD</strong><small>TRAVELS SERVICES</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <SiteSearch />
        <Link href="/contact" className="header-action">Plan your trip <ArrowUpRight size={15} /></Link>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className={"mobile-nav-panel" + (open ? " is-open" : "")} id="mobile-navigation" aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((item) => <Link key={item.href} href={item.href} onClick={close} tabIndex={open ? 0 : -1}>{item.label}</Link>)}
          <Link href="/faq" onClick={close} tabIndex={open ? 0 : -1}>FAQs</Link>
          <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1}>Contact</Link>
          <Link href="/contact" className="mobile-nav-cta" onClick={close} tabIndex={open ? 0 : -1}>Plan your trip <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
