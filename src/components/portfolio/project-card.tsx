"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/lib/portfolio";
import { useHighlight } from "@/lib/highlight-store";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

const statusLabel: Record<ProjectStatus, string> = {
  active: "Em desenvolvimento",
  maintenance: "Em manutenção",
  completed: "Concluído",
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const reduce = useReducedMotion();

  const highlightedId = useHighlight((s) => s.highlightedId);
  const isBeaming = highlightedId === project.id;

  return (
    <motion.div
      id={project.id}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative flex scroll-mt-24 flex-col rounded-xl border bg-card/60 transition-colors",
        isBeaming
          ? "border-foreground/30"
          : "border-border hover:border-foreground/15",
        isBeaming && "beam-active"
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Ver detalhes de ${project.name}`}
        className="flex flex-1 flex-col gap-4 p-5 text-left sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            {statusLabel[project.status]}
          </span>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border text-muted-foreground transition-all group-hover:border-foreground/30 group-hover:text-foreground">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {project.name}
          </h3>
          <p className="text-sm text-muted-foreground">{project.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-faint">
          {project.technologies.map((tech, i) => (
            <React.Fragment key={tech}>
              <span className="text-muted-foreground">{tech}</span>
              {i < project.technologies.length - 1 && (
                <span aria-hidden className="text-border">
                  /
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs text-faint">{project.period}</span>
          <span className="text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            Ver detalhes
          </span>
        </div>
      </button>
    </motion.div>
  );
}
