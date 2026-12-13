"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { destinations, featuredArticles } from "@/data/platform";

type SearchResult = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
  type: string;
};

type SiteSearchProps = {
  variant?: "icon" | "field";
};

export default function SiteSearch({ variant = "icon" }: SiteSearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo<SearchResult[]>(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    const destinationResults = destinations
      .filter((item) => (item.name + " " + item.region + " " + item.summary).toLowerCase().includes(term))
      .slice(0, 4)
      .map((item) => ({
        label: item.name,
        description: item.region + " · Destination guide",
        href: "/destinations/" + item.slug,
        type: "Destination",
      }));

    const articleResults = featuredArticles
      .filter((item) => (item.title + " " + item.category + " " + item.excerpt).toLowerCase().includes(term))
      .slice(0, 4)
      .map((item) => ({
        label: item.title,
        description: item.category + " · " + item.published,
        href: item.href,
        external: true,
        type: "Article",
      }));

    return [...destinationResults, ...articleResults].slice(0, 6);
  }, [query]);

  return (
    <div className={"site-search" + (variant === "field" ? " site-search-field" : "")}>
      <button
        className={variant === "field" ? "search-field" : "search-trigger"}
        type="button"
        aria-label={open ? "Close search" : "Search destinations and articles"}
        aria-expanded={open}
        aria-controls="site-search-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {variant === "field" ? (
          <>
            {open ? <X size={16} /> : <Search size={16} />}
            <span>{open ? "Close search" : "Search destinations, guides, companies"}</span>
          </>
        ) : (
          open ? <X size={17} /> : <Search size={17} />
        )}
      </button>
      {open && (
        <div className={"search-popover" + (variant === "field" ? " search-popover-field" : "")} id="site-search-panel">
          <label htmlFor="site-search-input">Search destinations and guides</label>
          <input
            id="site-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Everest, cost, season…"
            autoFocus
          />
          <div className="search-results" aria-live="polite">
            {query.trim().length === 0 && <p className="search-hint">Search the available destination and article index.</p>}
            {query.trim().length > 0 && results.length === 0 && <p className="search-hint">No matching results in this preview index.</p>}
            {results.map((result) => (
              result.external ? (
                <a href={result.href} key={result.href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                  <span><small>{result.type}</small><strong>{result.label}</strong><em>{result.description}</em></span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <Link href={result.href} key={result.href} onClick={() => setOpen(false)}>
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
