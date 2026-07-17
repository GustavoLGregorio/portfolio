import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Size of the overlapping-G mark in px. */
  size?: number;
}

/**
 * Minimalist logo mark: two overlapping "G"s set in the display font (Tilt
 * Warp — the same face as the hero name). The first G is near-white, the
 * second is the soft light-gray used for the hero's surname, echoing the
 * site's monochrome hierarchy. No background box.
 */
export function Logo({ className, size = 34 }: LogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center leading-none",
        className
      )}
      style={{ height: size, width: Math.round(size * 1.15) }}
      aria-label="Gustavo Luiz Gregorio"
      role="img"
    >
      {/* Back G — soft gray, shifted right + down. */}
      <span
        className="display-font absolute select-none text-soft"
        style={{
          fontSize: size,
          transform: `translate(${Math.round(size * 0.16)}px, ${Math.round(
            size * 0.08
          )}px)`,
        }}
      >
        G
      </span>
      {/* Front G — near-white. */}
      <span
        className="display-font absolute select-none text-foreground"
        style={{ fontSize: size }}
      >
        G
      </span>
    </span>
  );
}
