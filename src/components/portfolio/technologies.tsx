import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { TechCarousel } from "./tech-carousel";

export function Technologies() {
  return (
    <section
      id="tecnologias"
      className="relative scroll-mt-20 border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          index="02"
          eyebrow="Tecnologias"
          title="Ferramentas que uso no dia a dia."
          description="Toque em uma tecnologia para ir ao projeto onde ela aparece — o card correspondente recebe um destaque temporário."
        />
        <Reveal delay={0.1} className="mt-10">
          <TechCarousel />
        </Reveal>
      </div>
    </section>
  );
}
