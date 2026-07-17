"use client";

import * as React from "react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";
import { projects, type Project } from "@/lib/portfolio";

export function Projects() {
  const [active, setActive] = React.useState<Project | null>(null);
  const [open, setOpen] = React.useState(false);

  const handleOpen = React.useCallback((project: Project) => {
    setActive(project);
    setOpen(true);
  }, []);

  const handleOpenChange = React.useCallback((next: boolean) => {
    setOpen(next);
    if (!next) {
      // Defer clearing so the exit animation can run with the data present.
      window.setTimeout(() => setActive(null), 300);
    }
  }, []);

  return (
    <section id="projetos" className="relative scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projetos"
            title="Coisas que estou construindo."
            description="Uma seleção de projetos pessoais e profissionais. Clique em um card para ver detalhes, tecnologias e links."
          />
          <Reveal delay={0.1}>
            <span className="label-font text-sm text-muted-foreground">
              {projects.length} projetos ·{" "}
              {projects.filter((p) => p.inProgress).length} ativos
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} open={open} onOpenChange={handleOpenChange} />
    </section>
  );
}
