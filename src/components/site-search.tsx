"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { destinations, featuredArticles, travelPackages } from "@/data/platform";

type SearchResult = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
  type: string;
};

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo<SearchResult[]>(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    const destinationResults = destinations
      .filter((item) => (item.name + " " + item.region + " " + item.summary).toLowerCase().includes(term))
      .slice(0, 3)
      .map((item) => ({
        label: item.name,
        description: item.region + " · Destination",
        href: "/destinations/" + item.slug,
        type: "Destination",
      }));

    const packageResults = travelPackages
      .filter((item) => (item.title + " " + item.destination + " " + item.category + " " + item.summary).toLowerCase().includes(term))
      .slice(0, 4)
      .map((item) => ({
        label: item.title,
        description: item.duration + " · " + item.destination,
        href: "/packages/" + item.slug,
        type: "Package",
      }));

    const articleResults = featuredArticles
      .filter((item) => (item.title + " " + item.category + " " + item.excerpt).toLowerCase().includes(term))
      .slice(0, 2)
      .map((item) => ({
        label: item.title,
        description: item.category + " · " + item.published,
        href: item.href,
        external: true,
        type: "Journal",
      }));

    return [...destinationResults, ...packageResults, ...articleResults].slice(0, 7);
  }, [query]);

  return (
    <div className="site-search">
      <button
        className="search-trigger"
        type="button"
        aria-label={open ? "Close search" : "Search destinations and packages"}
        aria-expanded={open}
        aria-controls="site-search-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={17} /> : <Search size={17} />}
      </button>
      {open && (
        <div className="search-popover" id="site-search-panel">
          <label htmlFor="site-search-input">Search destinations, packages and stories</label>
          <input
            id="site-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Pokhara, Chitwan, trekking…"
            autoFocus
          />
          <div className="search-results" aria-live="polite">
            {query.trim().length === 0 && <p className="search-hint">Search the current destination and package preview.</p>}
            {query.trim().length > 0 && results.length === 0 && <p className="search-hint">No matching destinations or packages found.</p>}
            {results.map((result) => (
              result.external ? (
                <a href={result.href} key={result.type + result.href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                  <span><small>{result.type}</small><strong>{result.label}</strong><em>{result.description}</em></span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <Link href={result.href} key={result.type + result.href} onClick={() => setOpen(false)}>
                  <span><small>{result.type}</small><strong>{result.label}</strong><em>{result.description}</em></span>
                  <ArrowUpRight size={15} />
                </Link>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
