"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { company } from "@/data/gw";

const links = [
  { label: "Destinations", href: "/destinations" },
  { label: "Holiday Packages", href: "/packages" },
  { label: "Activities", href: "/activities" },
  { label: "Our Services", href: "/our-services" },
  { label: "Company", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => {
      const nav = navRef.current;
      setStuck(nav ? nav.getBoundingClientRect().top <= 1 : window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="header-top">
        <div className="header-utility">
          <div className="page-container header-utility-inner">
            <span className="header-tagline">
              {company.yearsOfExperience} years of crafting Himalayan journeys
            </span>
            <div className="header-utility-links">
              <a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>
                <Phone size={13} /> {company.phones[0]}
              </a>
              <a href={`mailto:${company.email}`}>
                <Mail size={13} /> {company.email}
              </a>
              <Link href="/plan-your-trip">Plan your trip</Link>
            </div>
          </div>
        </div>

        <div className="header-main">
          <div className="page-container header-main-inner">
            <Link href="/" className="brand brand-logo" aria-label={`${company.name} home`} onClick={close}>
              <Image src={company.logo} alt={company.name} width={210} height={54} className="brand-logo-image" priority />
            </Link>

            <div className="header-contact-strip">
              <span>Thamel, Kathmandu</span>
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp {company.whatsapp}
              </a>
            </div>

            <div className="header-main-actions">
              <Link href="/login" className="header-btn header-btn-ghost">Login</Link>
              <Link href="/plan-your-trip" className="header-btn header-btn-solid">
                Plan your trip <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div ref={navRef} className={"header-nav" + (stuck ? " is-stuck" : "")}>
        <div className="page-container header-nav-inner">
          <nav className="main-nav" aria-label="Main navigation">
            {links.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
          <div className="header-nav-actions">
            <Link href="/contact" className="header-nav-cta">
              Enquire now <ArrowUpRight size={14} />
            </Link>
          </div>
          <button
            className="mobile-nav-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={"mobile-nav-panel" + (open ? " is-open" : "")} id="mobile-navigation" aria-hidden={!open}>
          <nav aria-label="Mobile navigation">
            {links.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} tabIndex={open ? 0 : -1}>{item.label}</Link>
            ))}
            <Link href="/flight" onClick={close} tabIndex={open ? 0 : -1}>Flight</Link>
            <Link href="/car-rental" onClick={close} tabIndex={open ? 0 : -1}>Car rental</Link>
            <Link href="/b2b-partner" onClick={close} tabIndex={open ? 0 : -1}>B2B partner</Link>
            <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1}>Contact</Link>
            <Link href="/plan-your-trip" className="mobile-nav-cta" onClick={close} tabIndex={open ? 0 : -1}>
              Plan your trip <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
