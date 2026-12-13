"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Mail, Menu, MountainSnow, X } from "lucide-react";

const links = [
  { label: "Destinations", href: "/destinations" },
  { label: "Travel guides", href: "/guides" },
  { label: "Companies", href: "/companies" },
  { label: "Stories", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nhs-site-header">
      <div className="nhs-announcement">
        <div className="page-container nhs-announcement-inner">
          <span>Independent information &amp; discovery platform · Not a flight operator</span>
          <a href="mailto:info@nepalheliservices.com">
            <Mail size={13} aria-hidden="true" />
            info@nepalheliservices.com
          </a>
        </div>
      </div>

      <div className="nhs-navigation">
        <div className="page-container nhs-navigation-inner">
          <Link href="/" className="nhs-brand" aria-label="Nepal Heli Services home" onClick={close}>
            <span className="nhs-brand-mark" aria-hidden="true">
              <MountainSnow size={25} strokeWidth={1.35} />
            </span>
            <span className="nhs-brand-wordmark">
              <strong>NEPAL HELI SERVICES</strong>
              <small>HIMALAYAN AVIATION GUIDE</small>
            </span>
          </Link>

          <nav className="nhs-desktop-nav" aria-label="Main navigation">
            {links.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>

          <Link href="/companies" className="nhs-header-cta">
            Explore directory <ArrowUpRight size={15} />
          </Link>

          <button
            className="nhs-menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nhs-mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <div
          className={"nhs-mobile-menu" + (open ? " is-open" : "")}
          id="nhs-mobile-navigation"
          aria-hidden={!open}
        >
          <nav className="page-container" aria-label="Mobile navigation">
            {links.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} tabIndex={open ? 0 : -1}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1}>
              Contact the platform <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
