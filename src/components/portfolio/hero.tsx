"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Github, Linkedin } from "lucide-react";
import { socialLinks } from "@/lib/portfolio";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-border"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-16 h-px bg-foreground/10"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pb-28 sm:pt-40 md:pt-48">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 sm:gap-7"
        >
          <motion.p
            variants={item}
            className="label-font max-w-xl text-sm uppercase tracking-[0.18em] text-muted-foreground"
          >
            Full Stack Developer
          </motion.p>

          <motion.h1
            variants={item}
            className="display-font text-foreground"
          >
            <span className="block text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.92]">
              Gustavo
            </span>
            <span className="block text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.92] text-soft">
              Luiz Gregorio
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-2xl text-balance text-base text-muted-foreground sm:text-lg"
          >
            Desenvolvedor full stack construindo aplicações web com{" "}
            <span className="text-foreground">C# ASP.NET Core</span>,{" "}
            <span className="text-foreground">React</span> e{" "}
            <span className="text-foreground">Node</span>. Estudante de Análise
            e Desenvolvimento de Sistemas no IFPR e entusiasta de automações e
            inteligência artificial.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Ver projetos
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={socialLinks[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#sobre"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="group mt-16 hidden items-center gap-2 text-xs text-faint transition-colors hover:text-foreground sm:inline-flex"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          Role para explorar
        </motion.a>
      </div>
    </section>
  );
}
