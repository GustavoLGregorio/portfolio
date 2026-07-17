import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { skillGroups } from "@/lib/portfolio";

const facts = [
  { label: "Cargo atual", value: "Estagiário Full Stack" },
  { label: "Formação", value: "CST · Análise e Desenvolvimento de Sistemas" },
  { label: "Instituição", value: "IFPR — último ano" },
  { label: "Foco", value: "Web · APIs · Automações · IA" },
];

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="01"
          eyebrow="Sobre"
          title="Construindo produtos do banco de dados à interface."
          description="Trabalho com tudo que envolve uma aplicação web — do modelagem de banco em SQL Server e PostgreSQL até a interface em React e Next.js."
        />

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7" delay={0.05}>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Sou{" "}
                <span className="text-foreground">Gustavo Luiz Gregorio</span>,
                tenho 22 anos e atuo como desenvolvedor full stack. No dia a
                dia construo aplicações com{" "}
                <span className="text-foreground">C# e ASP.NET Core</span> no
                backend, bancos{" "}
                <span className="text-foreground">SQL Server</span> e{" "}
                <span className="text-foreground">PostgreSQL</span>, e
                interfaces com <span className="text-foreground">React</span>{" "}
                (Vite e Next.js), JavaScript e TypeScript.
              </p>
              <p>
                Tenho experiência profissional como estagiário full stack e
                mantenho uma série de projetos pessoais — open source, SaaS e
                web tools. Além da web, crio automações em{" "}
                <span className="text-foreground">Python</span> e{" "}
                <span className="text-foreground">n8n</span>, e sou entusiasta
                de inteligência artificial.
              </p>
              <p>
                Cursando o último ano de{" "}
                <span className="text-foreground">
                  Análise e Desenvolvimento de Sistemas
                </span>{" "}
                no IFPR. Busco sempre soluções sólidas, legíveis e que
                respeitem o usuário.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={0.1}>
            <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card/40">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-xs uppercase tracking-[0.14em] text-faint">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Compact skill reference — grouped, editorial (no pill badges). */}
        <div className="mt-14">
          <Reveal>
            <h3 className="text-xs uppercase tracking-[0.18em] text-faint">
              Áreas de atuação
            </h3>
          </Reveal>
          <div className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, idx) => (
              <Reveal key={group.label} delay={idx * 0.05}>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-foreground">
                    {group.label}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {group.items.join(" · ")}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
