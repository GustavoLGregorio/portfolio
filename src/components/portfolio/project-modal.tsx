"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ArrowUpRight, Github, Lock, Calendar, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/lib/portfolio";

const statusLabel: Record<ProjectStatus, string> = {
  active: "Em desenvolvimento",
  maintenance: "Em manutenção",
  completed: "Concluído",
};

const typeLabel: Record<Project["type"], string> = {
  opensource: "Open Source",
  saas: "SaaS",
  tool: "Web Tool",
  private: "Projeto privado",
};

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Centered modal that "shows" a project's full details. Uses Radix Dialog
 * primitives (for accessibility + focus trapping + ESC handling) with
 * Framer Motion driving a smooth scale/fade/slide enter-exit and a light
 * backdrop blur that makes the modal the clear focus without fully hiding
 * the page behind it.
 */
export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  const reduce = useReducedMotion();

  const hasGithub = project ? Boolean(project.githubUrl) : false;
  const hasProjectUrl = project ? Boolean(project.projectUrl) : false;
  const hasNoLinks = project ? !hasGithub && !hasProjectUrl : false;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal forceMount>
        {/* Overlay: light blur + soft dark fade */}
        <AnimatePresence>
          {open && (
            <DialogPrimitive.Overlay forceMount asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduce ? 0.01 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed inset-0 z-50 bg-background/55 backdrop-blur-[3px]"
              />
            </DialogPrimitive.Overlay>
          )}
        </AnimatePresence>

        {/* Content: scale + fade + subtle slide-up */}
        <AnimatePresence>
          {open && project && (
            <DialogPrimitive.Content forceMount asChild>
              <motion.div
                initial={{
                  opacity: 0,
                  scale: reduce ? 1 : 0.96,
                  y: reduce ? 0 : 10,
                }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  scale: reduce ? 1 : 0.97,
                  y: reduce ? 0 : 6,
                }}
                transition={{
                  duration: reduce ? 0.01 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-0 overflow-hidden rounded-xl border border-border/80 bg-card/95 shadow-2xl shadow-black/40 backdrop-blur-xl",
                  "max-h-[calc(100vh-3rem)] overflow-y-auto"
                )}
              >
                {/* Close button */}
                <DialogPrimitive.Close
                  className="absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-md border border-border/60 bg-background/40 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label="Fechar"
                >
                  <X className="h-4 w-4" />
                </DialogPrimitive.Close>

                <div className="flex flex-col">
                  {/* Header */}
                  <div className="flex flex-col gap-4 border-b border-border/60 p-6 pr-14 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                        {statusLabel[project.status]}
                      </span>
                      <span aria-hidden className="text-border">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Tag className="h-3 w-3" />
                        {typeLabel[project.type]}
                      </span>
                      <span aria-hidden className="text-border">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {project.period}
                      </span>
                    </div>

                    <DialogPrimitive.Title asChild>
                      <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                        {project.name}
                      </h2>
                    </DialogPrimitive.Title>

                    <DialogPrimitive.Description asChild>
                      <p className="text-balance text-sm text-muted-foreground sm:text-base">
                        {project.tagline}
                      </p>
                    </DialogPrimitive.Description>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col gap-6 p-6 sm:p-8">
                    <section className="flex flex-col gap-2.5">
                      <h3 className="text-xs uppercase tracking-[0.14em] text-faint">
                        Sobre o projeto
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                        {project.description}
                      </p>
                    </section>

                    <section className="flex flex-col gap-3">
                      <h3 className="text-xs uppercase tracking-[0.14em] text-faint">
                        Tecnologias
                      </h3>
                      <ul className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-border bg-background/40 px-2.5 py-1 text-xs text-muted-foreground"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="flex flex-col gap-2">
                      <h3 className="text-xs uppercase tracking-[0.14em] text-faint">
                        Estado
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.inProgress
                          ? "Sendo trabalhado ativamente — novas funcionalidades e melhorias em andamento."
                          : "Sem desenvolvimento ativo no momento."}
                      </p>
                    </section>
                  </div>

                  {/* Footer — actions */}
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-border/60 bg-background/30 p-6 sm:p-8">
                    {hasProjectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                      >
                        Ver projeto
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}
                    {hasGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    {hasNoLinks && (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground">
                        <Lock className="h-3.5 w-3.5" />
                        {typeLabel.private} · sem link público
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          )}
        </AnimatePresence>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
