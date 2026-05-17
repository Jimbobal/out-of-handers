import Image from "next/image";
import Link from "next/link";
import { band, links } from "@/lib/data";
import {
  AppleMusicIcon,
  FacebookIcon,
  InstagramIcon,
  SpotifyIcon,
  YouTubeIcon,
} from "./Icons";

const socials = [
  { Icon: SpotifyIcon, href: links.spotify, label: "Spotify" },
  { Icon: AppleMusicIcon, href: links.appleMusic, label: "Apple Music" },
  { Icon: YouTubeIcon, href: links.youtube, label: "YouTube" },
  { Icon: FacebookIcon, href: links.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: links.instagram, label: "Instagram" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white/95 ring-1 ring-gold/40">
            <Image
              src="/images/logo.jpeg"
              alt="The Out of Handers"
              fill
              sizes="80px"
              className="object-cover scale-[1.5]"
            />
          </div>

          <h2 className="mt-6 font-deco text-3xl sm:text-4xl uppercase tracking-tight text-gold-gradient">
            {band.name}
          </h2>
          <p className="mt-3 font-display italic text-lg text-gold">
            {band.tagline}
          </p>

          <div className="mt-8 gold-rule gold-rule-deco max-w-md w-full" />

          <div className="mt-8 flex items-center gap-2">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="p-3 rounded-full border border-border hover:border-gold/60 text-foreground-muted hover:text-gold transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <a
            href={links.email}
            className="mt-8 text-sm text-foreground-muted hover:text-gold transition-colors"
          >
            {band.email}
          </a>
          <div className="mt-1 text-sm text-foreground-subtle">
            {band.location}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground-subtle">
          <div>© {year} The Out of Handers. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span>Stanmore, North London</span>
            <span className="text-gold">◆</span>
            <Link href="#top" className="hover:text-gold transition-colors">
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
