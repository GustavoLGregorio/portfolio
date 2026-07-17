import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  /** Editorial index, e.g. "01". */
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal as="span">
        <span
          className={cn(
            "inline-flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-faint",
            align === "center" && "justify-center"
          )}
        >
          <span className="font-mono tabular-nums text-foreground/70">
            {index}
          </span>
          <span aria-hidden className="h-px w-6 bg-border" />
          <span className="label-font text-sm normal-case tracking-normal text-muted-foreground">
            {eyebrow}
          </span>
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-balance text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.05] tracking-tight">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "max-w-2xl text-balance text-base text-muted-foreground sm:text-lg",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
