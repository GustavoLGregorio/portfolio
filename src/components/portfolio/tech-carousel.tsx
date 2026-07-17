"use client";

import * as React from "react";
import { useLenis } from "./lenis-provider";
import { useHighlight } from "@/lib/highlight-store";
import { carouselTechs, techToProjectId } from "@/lib/portfolio";
import { getTechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

/**
 * Smooth, edge-faded marquee of technology chips.
 *
 * Two rows, same speed, opposite directions:
 *   Row 1 — first half of the tech list, scrolls left (normal).
 *   Row 2 — second half, scrolls right (reversed) and starts from the "end"
 *           of the list, so more distinct tools are visible at once.
 *
 * Each chip maps to the first project that uses that technology. Clicking a
 * linked chip Lenis-scrolls to that project card and pulses its border beam.
 */
export function TechCarousel() {
  const lenisRef = useLenis();
  const pulse = useHighlight((s) => s.pulse);

  const handleClick = (projectId: string | null) => {
    if (!projectId) return;
    const target = `#${projectId}`;
    // Offset for the fixed nav so the card title isn't hidden under it.
    lenisRef.current?.scrollTo(target, { offset: -96, duration: 1.4 });
    pulse(projectId, 3200);
  };

  // Split the list into two halves for the two rows.
  const mid = Math.ceil(carouselTechs.length / 2);
  const row1 = carouselTechs.slice(0, mid);
  const row2 = carouselTechs.slice(mid);

  return (
    <div className="flex flex-col gap-2.5">
      <MarqueeRow techs={row1} direction="normal" handleClick={handleClick} />
      <MarqueeRow techs={row2} direction="reverse" handleClick={handleClick} />
    </div>
  );
}

interface MarqueeRowProps {
  techs: string[];
  direction: "normal" | "reverse";
  handleClick: (projectId: string | null) => void;
}

function MarqueeRow({ techs, direction, handleClick }: MarqueeRowProps) {
  const items = React.useMemo(
    () =>
      techs.map((name) => ({
        name,
        icon: getTechIcon(name),
        projectId: techToProjectId[name] ?? null,
      })),
    [techs]
  );

  // Duplicate the list so the -50% translate loop is seamless.
  const loop = [...items, ...items];

  return (
    <div className="marquee-mask marquee-pause relative overflow-hidden">
      <ul
        className="marquee-track"
        style={{ ["--marquee-duration" as string]: "46s" }}
        data-dir={direction === "reverse" ? "reverse" : undefined}
        aria-label="Tecnologias que utilizo"
      >
        {loop.map((item, idx) => {
          const Icon = item.icon;
          const linked = Boolean(item.projectId);
          return (
            // Spacing between chips comes from the right margin + the
            // track's gap; this keeps them clearly separated.
            <li key={`${item.name}-${idx}`} className="mr-2.5 shrink-0">
              <button
                type="button"
                disabled={!linked}
                onClick={() => handleClick(item.projectId)}
                aria-label={
                  linked
                    ? `Ver projeto que usa ${item.name}`
                    : `${item.name} (sem projeto vinculado)`
                }
                className={cn(
                  // Cohesive with the site: no heavy border, subtle
                  // background, quiet hover lift. Monochrome throughout.
                  "group flex items-center gap-2.5 rounded-full px-4 py-2 transition-all duration-200",
                  linked
                    ? "cursor-pointer bg-foreground/[0.04] text-soft hover:bg-foreground/[0.08] hover:text-foreground"
                    : "cursor-default bg-transparent text-faint"
                )}
              >
                <Icon
                  className={cn(
                    "h-[18px] w-[18px] transition-transform duration-200",
                    linked && "group-hover:scale-110"
                  )}
                  aria-hidden
                />
                <span className="text-sm font-medium tracking-tight">
                  {item.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
