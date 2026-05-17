type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
};

export function SectionLabel({ eyebrow, title, description, align = "center" }: Props) {
  return (
    <div
      className={
        align === "center"
          ? "text-center max-w-3xl mx-auto"
          : "max-w-3xl"
      }
    >
      <div
        className={
          align === "center"
            ? "flex items-center justify-center gap-3"
            : "flex items-center gap-3"
        }
      >
        <span className="h-px w-10 bg-gold" />
        <span className="label-deco">{eyebrow}</span>
        <span className="h-px w-10 bg-gold" />
      </div>
      <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight">
        {title}
      </h2>
      {description && (
        <p
          className={
            (align === "center" ? "mx-auto " : "") +
            "mt-5 text-lg text-foreground-muted leading-relaxed max-w-2xl"
          }
        >
          {description}
        </p>
      )}
    </div>
  );
}
