import { members } from "@/lib/data";
import { instrumentIcon } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function Members() {
  return (
    <section className="relative py-24 sm:py-32 bg-background-elevated grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="The Lineup"
          title={
            <>
              Six players. One <span className="italic text-gold">groove</span>.
            </>
          }
          description="Each member brings their own voice — together they make the swing irresistible."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {members.map((m, i) => {
            const Icon = instrumentIcon[m.instrument as keyof typeof instrumentIcon];
            return (
              <div
                key={m.name}
                className="group relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-background-card transition-all hover:border-gold/60 hover:-translate-y-1 duration-500"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal/20 via-background-card to-background opacity-90" />
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gold/5 blur-3xl transition-all duration-700 group-hover:bg-gold/15" />

                <div className="absolute top-5 right-5 text-foreground-subtle/40 group-hover:text-gold/70 transition-colors duration-500">
                  {Icon ? <Icon className="w-14 h-14 sm:w-20 sm:h-20" /> : null}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <div className="label-deco mb-3 text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-display text-3xl sm:text-4xl text-foreground leading-none">
                    {m.name}
                  </div>
                  <div className="mt-2 text-sm sm:text-base text-foreground-muted tracking-wide">
                    {m.role}
                  </div>
                </div>

                <div className="absolute inset-x-5 bottom-[6.5rem] sm:bottom-28 h-px bg-gradient-to-r from-gold/60 via-gold/20 to-transparent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
