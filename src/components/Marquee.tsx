const words = [
  "Jazz",
  "Swing",
  "Soul",
  "Blues",
  "Standards",
  "Five-Piece",
  "North London",
  "Smooth Vocals",
  "Live Brass",
  "Dance Floor",
];

export function Marquee() {
  return (
    <div className="relative border-y border-border bg-background-elevated overflow-hidden py-6 sm:py-8">
      <div className="flex marquee whitespace-nowrap w-max">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            {words.map((word, j) => (
              <span key={`${i}-${j}`} className="flex items-center">
                <span className="font-deco text-3xl sm:text-5xl uppercase mx-8 sm:mx-12 text-foreground/85">
                  {word}
                </span>
                <span className="text-gold text-xl mx-2">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background-elevated to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background-elevated to-transparent" />
    </div>
  );
}
