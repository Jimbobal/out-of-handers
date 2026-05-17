import Image from "next/image";
import { band, links } from "@/lib/data";
import { AppleMusicIcon, ArrowIcon, MailIcon, PlayIcon, SpotifyIcon } from "./Icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden grain"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/band-photo.jpg"
          alt="The Out of Handers performing live"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>

      <div className="absolute top-1/2 left-8 -translate-y-1/2 hidden xl:flex flex-col items-center gap-6 z-10">
        <div className="h-24 w-px bg-gradient-to-b from-transparent to-gold/60" />
        <span className="label-deco rotate-[-90deg] origin-center whitespace-nowrap tracking-[0.4em] text-[0.65rem]">
          Estd · Stanmore
        </span>
        <div className="h-24 w-px bg-gradient-to-t from-transparent to-gold/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 min-h-screen flex flex-col justify-center pt-24 pb-16">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 fade-up" style={{ animationDelay: "0.1s" }}>
            <span className="h-px w-12 bg-gold" />
            <span className="label-deco">Jazz · Swing · Soul · Blues</span>
          </div>

          <h1
            className="font-deco text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] tracking-tight uppercase fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="block text-foreground/90">The</span>
            <span className="block text-gold-gradient -mt-2 sm:-mt-4">Out of</span>
            <span className="block text-foreground/90 -mt-2 sm:-mt-4">Handers</span>
          </h1>

          <p
            className="mt-10 font-display italic text-2xl sm:text-3xl text-gold tracking-wide fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            {band.tagline}
          </p>

          <p
            className="mt-6 max-w-xl text-base sm:text-lg text-foreground-muted leading-relaxed fade-up"
            style={{ animationDelay: "0.55s" }}
          >
            A five-piece jazz and swing band from {band.location}. Timeless standards
            and modern hits, played with the warmth of a back-room speakeasy and
            the polish of a Soho supper club.
          </p>

          <div
            className="mt-10 flex flex-wrap gap-3 sm:gap-4 fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            <a
              href={links.email}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gold text-background font-medium tracking-wide transition-all hover:bg-gold-bright hover:shadow-[0_0_40px_-5px_rgba(212,168,87,0.7)]"
            >
              <MailIcon className="w-5 h-5" />
              Book the Band
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#music"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full border border-gold/50 text-foreground font-medium tracking-wide transition-all hover:border-gold hover:bg-gold/10"
            >
              <PlayIcon className="w-4 h-4 text-gold" />
              Hear the EP
            </a>
          </div>

          <div
            className="mt-10 flex items-center gap-6 fade-up"
            style={{ animationDelay: "0.85s" }}
          >
            <span className="label-deco text-foreground-subtle">Stream on</span>
            <a
              href={links.spotify}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Spotify"
              className="text-foreground-muted hover:text-gold transition-colors"
            >
              <SpotifyIcon className="w-6 h-6" />
            </a>
            <a
              href={links.appleMusic}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Apple Music"
              className="text-foreground-muted hover:text-gold transition-colors"
            >
              <AppleMusicIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3 text-foreground-subtle">
        <span className="label-deco text-[0.6rem]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  );
}
