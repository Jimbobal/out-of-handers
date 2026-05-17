"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon, MailIcon, MenuIcon, SpotifyIcon } from "./Icons";
import { links } from "@/lib/data";

const navItems = [
  { label: "Music", href: "#music" },
  { label: "Videos", href: "#videos" },
  { label: "Setlist", href: "#setlist" },
  { label: "Band", href: "#band" },
  { label: "Lineups", href: "#lineups" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
        <Link href="#top" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white/95 ring-1 ring-gold/40 transition-all group-hover:ring-gold">
            <Image
              src="/images/logo.jpeg"
              alt="The Out of Handers"
              fill
              sizes="44px"
              className="object-cover scale-[1.5]"
              priority
            />
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-display text-base font-semibold tracking-wide">
              The Out of Handers
            </div>
            <div className="label-deco text-[0.6rem] tracking-[0.25em] text-gold-deep">
              Jazz · Swing · Soul
            </div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-7 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="relative text-foreground-muted hover:text-gold transition-colors py-2 group"
              >
                {item.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href={links.spotify}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden md:inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-gold transition-colors"
          >
            <SpotifyIcon className="w-4 h-4" />
            <span>Listen</span>
          </a>
          <a
            href={links.email}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wide rounded-full bg-gold text-background hover:bg-gold-bright transition-all hover:shadow-[0_0_30px_-5px_rgba(212,168,87,0.6)]"
          >
            <MailIcon className="w-4 h-4" />
            Book the Band
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="sm:hidden text-foreground p-2 -mr-2"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-background/98 backdrop-blur-xl sm:hidden">
          <div className="flex items-center justify-between h-16 px-5">
            <span className="font-display text-base">The Out of Handers</span>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="text-foreground p-2 -mr-2"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
          <ul className="flex flex-col items-center justify-center gap-6 mt-20">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl text-foreground hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-6">
              <a
                href={links.email}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium tracking-wide rounded-full bg-gold text-background"
              >
                <MailIcon className="w-5 h-5" />
                Book the Band
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
