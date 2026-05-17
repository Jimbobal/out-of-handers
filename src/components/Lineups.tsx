import { lineups, links } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { ArrowIcon } from "./Icons";

export function Lineups() {
  return (
    <section id="lineups" className="relative py-24 sm:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="Pick Your Sound"
          title={
            <>
              Duo, trio, or the <span className="italic text-gold">full five-piece</span>.
            </>
          }
          description="Tailored to the room and the moment. Subtle and intimate, lounge-cool, or full dance-floor swing — your call."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {lineups.map((l, i) => (
            <div
              key={l.size}
              className="group relative p-8 sm:p-10 rounded-2xl border border-border bg-background-elevated hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-baseline justify-between mb-8">
                <div className="font-deco text-2xl sm:text-3xl text-gold-gradient">
                  {l.size}
                </div>
                <div className="label-deco text-foreground-subtle">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="font-display text-2xl sm:text-3xl text-foreground leading-tight">
                {l.title}
              </div>

              <p className="mt-5 text-foreground-muted leading-relaxed">
                {l.description}
              </p>

              <div className="mt-8 pt-6 border-t border-border/60">
                <div className="label-deco mb-2 text-foreground-subtle">
                  Ideal for
                </div>
                <div className="text-sm text-foreground-muted">{l.ideal}</div>
              </div>

              <div className="mt-8 h-px bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={links.email}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gold text-background font-medium tracking-wide transition-all hover:bg-gold-bright hover:shadow-[0_0_40px_-5px_rgba(212,168,87,0.7)]"
          >
            Get a quote for your event
            <ArrowIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
