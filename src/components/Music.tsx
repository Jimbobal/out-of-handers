import { ep, links } from "@/lib/data";
import { AppleMusicIcon, ArrowIcon, MusicNoteIcon, SpotifyIcon } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function Music() {
  return (
    <section id="music" className="relative py-24 sm:py-32 bg-background-elevated grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="Now Playing"
          title={
            <>
              The debut EP is <span className="italic text-gold-gradient">out now</span>.
            </>
          }
          description={`Six tracks. ${ep.durationMinutes} minutes of swing, soul and sway. Released ${ep.releaseDate}.`}
        />

        <div className="mt-16 grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-3 relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-gold/40 via-gold/0 to-gold/30 rounded-2xl blur-md opacity-60" />
            <div className="relative rounded-2xl overflow-hidden border border-border bg-background">
              <iframe
                src={ep.spotifyEmbed}
                width="100%"
                height="380"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="The Out of Handers on Spotify"
                className="block"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="label-deco mb-3">Featured Tracks</div>
            <ul className="space-y-3">
              {ep.featured.map((track, i) => (
                <li
                  key={track}
                  className="group flex items-baseline gap-4 py-2 border-b border-border/50 last:border-0"
                >
                  <span className="font-deco text-gold/70 group-hover:text-gold transition-colors w-7 text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl sm:text-2xl text-foreground tracking-wide">
                    {track}
                  </span>
                  <MusicNoteIcon className="w-4 h-4 text-gold/0 group-hover:text-gold ml-auto transition-colors" />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href={links.spotify}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-foreground text-background font-medium transition-all hover:bg-gold"
              >
                <SpotifyIcon className="w-5 h-5" />
                Open in Spotify
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={links.appleMusic}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full border border-gold/50 text-foreground font-medium transition-all hover:border-gold hover:bg-gold/10"
              >
                <AppleMusicIcon className="w-5 h-5 text-gold" />
                Apple Music
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
