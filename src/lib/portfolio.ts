export type ProjectStatus = "active" | "completed" | "maintenance";

export type ProjectType = "opensource" | "saas" | "tool" | "private";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  /** True when currently being worked on (drives the "Em desenvolvimento" badge). */
  inProgress: boolean;
  /** Year or period, e.g. "2025" or "2024 — atual". */
  period: string;
  /** Live project page / demo. Optional. */
  projectUrl?: string;
  /** GitHub repository. Optional — omitted for closed-source / private projects. */
  githubUrl?: string;
  type: ProjectType;
}

/**
 * Placeholder projects. Replace `name`, `tagline`, `description`, urls and
 * technologies with real data as projects are added. The set below intentionally
 * covers every card state the UI must support:
 *  - open source with live URL + GitHub
 *  - SaaS / closed source with live URL but NO GitHub
 *  - tool with GitHub only
 *  - in-progress (active) project
 *  - completed project
 *  - maintenance project
 */
export const projects: Project[] = [
  {
    id: "project-aurora",
    name: "Project Aurora",
    tagline: "Plataforma SaaS de automação de fluxos de trabalho",
    description:
      "Plataforma SaaS para automação de fluxos de trabalho com integrações personalizadas, painel analítico e execução de pipelines em tempo real. Projeto fechado — o código-fonte não é público, mas a aplicação está disponível para uso.",
    technologies: ["Next.js", "ASP.NET Core", "PostgreSQL", "n8n", "TypeScript"],
    status: "active",
    inProgress: true,
    period: "2024 — atual",
    projectUrl: "#",
    type: "saas",
  },
  {
    id: "devkit-cli",
    name: "DevKit CLI",
    tagline: "Toolkit open source para scaffolding de projetos",
    description:
      "CLI open source para scaffolding rápido de projetos full stack com templates configuráveis, geração de código e integração com bancos de dados. Totalmente open source — Issues e PRs são bem-vindas.",
    technologies: ["Node.js", "Bun", "TypeScript", "Commander"],
    status: "active",
    inProgress: true,
    period: "2025",
    projectUrl: "#",
    githubUrl: "https://github.com/GustavoLGregorio",
    type: "opensource",
  },
  {
    id: "insight-board",
    name: "Insight Board",
    tagline: "Dashboard de métricas em tempo real",
    description:
      "Dashboard de métricas em tempo real com visualizações interativas, exportação de relatórios e controle de acesso por papéis. Projeto interno de produto, sem repositório público.",
    technologies: ["React", "Vite", "SQL Server", "Recharts"],
    status: "completed",
    inProgress: false,
    period: "2024",
    projectUrl: "#",
    type: "private",
  },
  {
    id: "snippet-vault",
    name: "Snippet Vault",
    tagline: "Gerenciador de snippets com busca semântica",
    description:
      "Web tool open source para armazenar e buscar snippets de código com busca semântica, organização por tags e compartilhamento via link. Leve, rápido e sem dependência de backend pesado.",
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    status: "maintenance",
    inProgress: false,
    period: "2023",
    githubUrl: "https://github.com/GustavoLGregorio",
    type: "tool",
  },
  {
    id: "flow-orchestrator",
    name: "Flow Orchestrator",
    tagline: "Orquestrador de automações em Python",
    description:
      "Serviço de orquestração de automações escritas em Python, com agendamento, retries e observabilidade. Em desenvolvimento ativo — novas integrações sendo adicionadas continuamente.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    status: "active",
    inProgress: true,
    period: "2025 — atual",
    githubUrl: "https://github.com/GustavoLGregorio",
    type: "opensource",
  },
  {
    id: "ledger-api",
    name: "Ledger API",
    tagline: "API de contabilidade para pequenas empresas",
    description:
      "API REST para gestão contábil de pequenas empresas, com lançamentos, conciliação e relatórios fiscais. Backend fechado utilizado por um produto SaaS — sem repositório público.",
    technologies: ["ASP.NET Core", "C#", "SQL Server", "Docker"],
    status: "completed",
    inProgress: false,
    period: "2024",
    type: "private",
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Backend",
    items: ["C#", "ASP.NET Core", "Node.js", "Bun", "Python", "REST APIs"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    label: "Banco de dados",
    items: ["SQL Server", "PostgreSQL", "Prisma"],
  },
  {
    label: "Automação & IA",
    items: ["n8n", "Python", "Integrações", "LLMs"],
  },
];

/**
 * Technologies shown in the interactive carousel, in display order.
 * Each maps (via `techToProjectId`) to the first project that uses it, so
 * clicking the chip scrolls to that project card. Keep this curated — it is
 * the tech showcase, not an exhaustive skill list.
 */
export const carouselTechs: string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Vite",
  "Node.js",
  "Bun",
  "Tailwind CSS",
  "ASP.NET Core",
  "SQL Server",
  "PostgreSQL",
  "Python",
  "FastAPI",
  "Docker",
  "n8n",
  "Prisma",
];

/**
 * Map of technology → id of the first project that uses it.
 * Used by the carousel to know which card to scroll to.
 */
export const techToProjectId: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const project of projects) {
    for (const tech of project.technologies) {
      if (!(tech in map)) map[tech] = project.id;
    }
  }
  return map;
})();

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gustavo-luiz-gregorio/",
    handle: "gustavo-luiz-gregorio",
  },
  {
    label: "GitHub",
    href: "https://github.com/GustavoLGregorio",
    handle: "@GustavoLGregorio",
  },
];
