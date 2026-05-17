import Image from "next/image";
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
              Five players. One <span className="italic text-gold">groove</span>.
            </>
          }
          description="Each member brings their own voice — together they make the swing irresistible."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
          {members.map((m, i) => {
            const Icon = instrumentIcon[m.instrument as keyof typeof instrumentIcon];
            const hasPhoto = !!m.photo;

            return (
              <div
                key={m.name}
                className="group relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-background-card transition-all hover:border-gold/60 hover:-translate-y-1 duration-500"
              >
                {hasPhoto ? (
                  <>
                    <Image
                      src={m.photo!}
                      alt={`${m.name} of The Out of Handers — ${m.role}`}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: m.photoPosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/0" />
                    <div className="absolute inset-0 ring-inset ring-1 ring-gold/0 group-hover:ring-gold/40 transition-all duration-500" />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-teal/20 via-background-card to-background opacity-90" />
                    <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gold/5 blur-3xl transition-all duration-700 group-hover:bg-gold/15" />
                    <div className="absolute top-5 right-5 text-foreground-subtle/40 group-hover:text-gold/70 transition-colors duration-500">
                      {Icon ? <Icon className="w-14 h-14 sm:w-20 sm:h-20" /> : null}
                    </div>
                  </>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10">
                  <div className="label-deco mb-2 text-gold/90">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl text-foreground leading-none">
                    {m.name}
                  </div>
                  <div className="mt-1.5 text-sm text-foreground-muted tracking-wide flex items-center gap-2">
                    {Icon ? <Icon className="w-3.5 h-3.5 text-gold" /> : null}
                    {m.role}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
