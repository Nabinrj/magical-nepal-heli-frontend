"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, MountainSnow, X } from "lucide-react";
import SiteSearch from "@/components/site-search";

const links = [
  { label: "Destinations", href: "/destinations" },
  { label: "Travel guides", href: "/guides" },
  { label: "Companies", href: "/companies" },
  { label: "Pilgrimage", href: "/pilgrimage-tours" },
  { label: "Heli trekking", href: "/heli-trekking" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-pill page-container">
        <Link href="/" className="brand" aria-label="Nepal Heli Services home" onClick={close}>
          <span className="brand-mark"><MountainSnow size={22} strokeWidth={1.6} /></span>
          <span className="brand-wordmark"><strong>NEPAL HELI</strong><small>SERVICES</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <SiteSearch />
        <Link href="/list-your-agency" className="header-action">List your agency <ArrowUpRight size={15} /></Link>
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
          <Link href="/blog" onClick={close} tabIndex={open ? 0 : -1}>News & articles</Link>
          <Link href="/about" onClick={close} tabIndex={open ? 0 : -1}>About the platform</Link>
          <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1}>Contact</Link>
          <Link href="/list-your-agency" className="mobile-nav-cta" onClick={close} tabIndex={open ? 0 : -1}>List your agency <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
