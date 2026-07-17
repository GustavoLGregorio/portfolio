import type { ComponentType, SVGProps } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiVite,
  SiNodedotjs,
  SiBun,
  SiTailwindcss,
  SiDotnet,
  SiPostgresql,
  SiPython,
  SiFastapi,
  SiDocker,
  SiN8N,
  SiPrisma,
} from "react-icons/si";
import { Database } from "lucide-react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/**
 * Technology → brand icon mapping.
 *
 * Most come from Simple Icons (react-icons/si). A few techs have no public
 * brand mark in that set (e.g. SQL Server) and fall back to a neutral lucide
 * glyph so the carousel stays consistent and monochrome.
 */
export const techIconMap: Record<string, IconComponent> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Vite: SiVite,
  "Node.js": SiNodedotjs,
  Bun: SiBun,
  "Tailwind CSS": SiTailwindcss,
  "ASP.NET Core": SiDotnet,
  // No Simple Icons mark for SQL Server — use a neutral database glyph.
  "SQL Server": Database,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  FastAPI: SiFastapi,
  Docker: SiDocker,
  n8n: SiN8N,
  Prisma: SiPrisma,
};

export const fallbackTechIcon: IconComponent = Database;

export function getTechIcon(name: string): IconComponent {
  return techIconMap[name] ?? fallbackTechIcon;
}
