import { Github, Linkedin, ArrowUpRight, ArrowUp } from "lucide-react";
import { Reveal } from "./reveal";
import { socialLinks } from "@/lib/portfolio";
import { Logo } from "./logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="relative mt-auto scroll-mt-20">
      {/* Contact CTA */}
      <div className="relative overflow-hidden border-b border-border">
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <span className="inline-flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-faint">
              <span className="font-mono tabular-nums text-foreground/70">
                04
              </span>
              <span aria-hidden className="h-px w-6 bg-border" />
              <span className="label-font text-sm normal-case tracking-normal text-muted-foreground">
                Contato
              </span>
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 max-w-3xl text-balance text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.05] tracking-tight">
              Vamos construir algo juntos.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
              Aberto a oportunidades, colaborações e conversas sobre
              desenvolvimento, automações e IA. O melhor lugar para me
              encontrar é o LinkedIn.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-lg border border-border bg-card/50 px-4 py-3 text-sm transition-colors hover:border-foreground/30 hover:bg-secondary"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/40">
                    {link.label === "GitHub" ? (
                      <Github className="h-4 w-4" />
                    ) : (
                      <Linkedin className="h-4 w-4" />
                    )}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {link.label}
                    </span>
                    <span className="text-xs text-faint">{link.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Slim bottom bar */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-1 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left">
          <Logo size={26} />
          <p className="text-xs text-faint">
            © {year} Gustavo Luiz Gregorio. Construído com Next.js, React e
            Tailwind CSS.
          </p>
        </div>
        <a
          href="#topo"
          className="group inline-flex items-center gap-1.5 rounded-md border border-border bg-card/50 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
        >
          Voltar ao topo
          <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
