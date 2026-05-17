import { band, setlist } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";

const stats = [
  { value: "5", label: "Piece Band" },
  { value: setlist.length.toString() + "+", label: "Songs in Set" },
  { value: "2026", label: "Debut EP" },
  { value: "1", label: "Tagline We Live By" },
];

export function About() {
  return (
    <section id="band" className="relative py-24 sm:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="The Story"
          title={
            <>
              A <span className="text-gold-gradient italic">five-piece</span> from
              the heart of Stanmore.
            </>
          }
          description={band.bio}
        />

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-background-elevated px-6 py-10 sm:py-12 text-center"
            >
              <div className="font-display text-5xl sm:text-6xl text-gold-gradient leading-none">
                {stat.value}
              </div>
              <div className="mt-3 label-deco text-foreground-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
