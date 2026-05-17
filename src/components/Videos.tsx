import { links } from "@/lib/data";
import { ArrowIcon, PlayIcon, YouTubeIcon } from "./Icons";
import { SectionLabel } from "./SectionLabel";

const reels = [
  { tag: "Live Set", title: "Studio Session — All of Me" },
  { tag: "Festival", title: "Welwyn Garden Food Festival" },
  { tag: "Rehearsal", title: "Behind the Beat" },
];

export function Videos() {
  return (
    <section id="videos" className="relative py-24 sm:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="See Us Live"
          title={
            <>
              Watch the band <span className="italic text-gold">in motion</span>.
            </>
          }
          description="Live sets, rehearsal cuts and festival highlights — straight from the YouTube channel."
        />

        <div className="mt-16 grid lg:grid-cols-5 gap-6">
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer noopener"
            className="group relative lg:col-span-3 aspect-video lg:aspect-auto rounded-2xl overflow-hidden border border-border bg-background-elevated transition-all hover:border-gold/60"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-deep/60 via-background to-background" />
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-foreground-muted">
                <YouTubeIcon className="w-6 h-6 text-[#FF0000]" />
                <span className="label-deco text-foreground-muted">
                  YouTube Channel
                </span>
              </div>
              <ArrowIcon className="w-5 h-5 text-foreground-subtle group-hover:text-gold group-hover:translate-x-1 transition-all" />
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gold/30 blur-2xl scale-150 group-hover:scale-[2] transition-transform duration-700" />
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gold flex items-center justify-center transition-all group-hover:bg-gold-bright group-hover:scale-110">
                  <PlayIcon className="w-8 h-8 sm:w-10 sm:h-10 text-background translate-x-0.5" />
                </div>
              </div>
              <div className="mt-8 font-display text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
                @TheOutOfHandersBand
              </div>
              <div className="mt-3 text-foreground-muted">
                Live performances, rehearsals & studio sessions
              </div>
            </div>
          </a>

          <div className="lg:col-span-2 flex flex-col gap-6">
            {reels.map((reel, i) => (
              <a
                key={reel.title}
                href={links.youtube}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center gap-5 p-5 sm:p-6 rounded-2xl border border-border bg-background-elevated transition-all hover:border-gold/60 hover:-translate-y-0.5"
              >
                <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-background border border-border/60">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal/40 to-background flex items-center justify-center">
                    <PlayIcon className="w-6 h-6 text-gold" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="label-deco text-gold/80 mb-1.5">
                    {String(i + 1).padStart(2, "0")} · {reel.tag}
                  </div>
                  <div className="font-display text-lg sm:text-xl text-foreground truncate">
                    {reel.title}
                  </div>
                </div>
              </a>
            ))}
            <a
              href={links.youtube}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-2 inline-flex items-center gap-2 self-start text-sm text-gold hover:text-gold-bright"
            >
              All videos on YouTube
              <ArrowIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
