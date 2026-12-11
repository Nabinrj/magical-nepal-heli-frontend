"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, MountainSnow, X } from "lucide-react";

const navigation = [
  { label: "Experiences", href: "/experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "The aircraft", href: "/#aircraft" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Nepal Heli Services home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <MountainSnow size={25} strokeWidth={1.45} />
          </span>
          <span className="brand-copy">
            <strong>NEPAL HELI</strong>
            <small>SERVICES</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/#enquiry">
          Plan your journey <ArrowUpRight size={16} />
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`mobile-nav-panel ${menuOpen ? "is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              {item.label}
            </Link>
          ))}
          <Link className="mobile-nav-cta" href="/#enquiry" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
            Plan your journey <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
