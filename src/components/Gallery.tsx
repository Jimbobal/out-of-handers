import Image from "next/image";
import { SectionLabel } from "./SectionLabel";

const photos = [
  {
    src: "/images/live/live-04.jpg",
    alt: "The Out of Handers performing at the Royal Oak — full band on stage",
    caption: "Royal Oak · Watford",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/images/live/live-02.jpg",
    alt: "Hilla mid-vocal with the band behind her",
    caption: "Mid-set",
    span: "",
  },
  {
    src: "/images/live/live-03.jpg",
    alt: "James on bass and the band setting up",
    caption: "Stage right",
    span: "",
  },
  {
    src: "/images/live/live-01.jpg",
    alt: "The full band performing under festoon lights",
    caption: "Under the lights",
    span: "lg:col-span-2",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="Live"
          title={
            <>
              On stage, <span className="italic text-gold">in the room</span>.
            </>
          }
          description="Recent shots from the Royal Oak in Watford — a taste of what to expect on the night."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={
                "group relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-background-elevated " +
                photo.span
              }
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-center gap-3">
                <span className="font-deco text-xs text-gold tracking-[0.3em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-gold/60" />
                <span className="label-deco text-foreground">{photo.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
