"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { socialLinks } from "@/lib/portfolio";
import { Logo } from "./logo";

const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        // Full-width header: the background spans the whole viewport so it
        // never reads as a narrow "box" detached from the page. Only appears
        // once scrolled, with a soft, sophisticated drop shadow below.
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled &&
          "border-b border-border/60 bg-background/70 backdrop-blur-md shadow-[0_16px_50px_-20px_rgba(0,0,0,0.7)]"
      )}
    >
      {/* Content constrained to the reading width. */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#topo"
          className="group inline-flex items-center gap-2.5"
          aria-label="Voltar ao topo"
        >
          <Logo size={30} className="transition-opacity group-hover:opacity-80" />
          <span className="hidden text-sm font-medium text-foreground/90 sm:inline">
            Gustavo Luiz Gregorio
          </span>
        </a>

        <nav className="flex items-center gap-0.5 sm:gap-1">
          {/* Hide text links on the smallest screens to avoid crowding. */}
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground xs:inline-block sm:inline-block"
            >
              {item.label}
            </a>
          ))}

          <div className="mx-1 hidden h-5 w-px bg-border sm:block" />

          {/* LinkedIn first (recruiters look there first), then GitHub. */}
          <div className="flex items-center gap-0.5">
            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={socialLinks[1].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>

          <a
            href="#contato"
            className="ml-1 hidden items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary sm:inline-flex"
          >
            Contato
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
