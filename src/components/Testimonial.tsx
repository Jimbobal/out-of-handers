import { testimonial } from "@/lib/data";

export function Testimonial() {
  return (
    <section className="relative py-24 sm:py-32 grain overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-teal-deep/10 to-background pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <div className="font-deco text-7xl sm:text-9xl text-gold/30 leading-none -mb-6 select-none">
          &ldquo;
        </div>
        <blockquote className="font-display text-2xl sm:text-4xl lg:text-5xl text-foreground leading-tight italic">
          {testimonial.quote}
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gold" />
          <cite className="label-deco not-italic">{testimonial.attribution}</cite>
          <span className="h-px w-12 bg-gold" />
        </div>
      </div>
    </section>
  );
}
