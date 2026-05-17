"use client";

import { useMemo, useState } from "react";
import { setlist } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { SearchIcon } from "./Icons";

export function Setlist() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return setlist;
    return setlist.filter((s) => s.toLowerCase().includes(q));
  }, [query]);

  return (
    <section id="setlist" className="relative py-24 sm:py-32 bg-background-elevated grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="The Repertoire"
          title={
            <>
              <span className="text-gold-gradient">{setlist.length}</span> standards,
              every one a request away.
            </>
          }
          description="From Sinatra to Sade, Ipanema to Mustang Sally. Pick a few favourites or trust us with the whole evening."
        />

        <div className="mt-12 max-w-xl mx-auto">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-subtle" />
            <input
              type="search"
              placeholder="Search the setlist… (try 'Sway' or 'Moondance')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full bg-background border border-border focus:border-gold focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-foreground-subtle transition-all"
            />
          </div>
          <div className="mt-3 text-center text-xs text-foreground-subtle">
            Showing {filtered.length} of {setlist.length}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-1">
          {filtered.map((song, i) => (
            <div
              key={song}
              className="group flex items-baseline gap-4 py-3 border-b border-border/40 hover:border-gold/40 transition-colors"
            >
              <span className="font-deco text-xs text-gold/60 group-hover:text-gold w-8 tabular-nums transition-colors">
                {String(setlist.indexOf(song) + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg text-foreground leading-tight">
                {song}
              </span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="sm:col-span-2 lg:col-span-3 text-center py-12 text-foreground-muted italic">
              No match — but we&apos;ll happily learn one for your event.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
