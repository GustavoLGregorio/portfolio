import { Nav } from "@/components/portfolio/nav";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Technologies } from "@/components/portfolio/technologies";
import { Projects } from "@/components/portfolio/projects";
import { Footer } from "@/components/portfolio/footer";
import { LenisProvider } from "@/components/portfolio/lenis-provider";
import { InteractiveBackground } from "@/components/portfolio/interactive-background";
import { ShaderBackground } from "@/components/portfolio/shader-background";

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative flex min-h-screen flex-col">
        {/* Layer order (back → front): diamond vignette shader, then the
            interactive dot canvas, then the page content. All are fixed,
            non-interactive layers; content sits at z-10. */}
        <ShaderBackground />
        <InteractiveBackground />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">
            <Hero />
            <About />
            <Technologies />
            <Projects />
          </main>
          <Footer />
        </div>
      </div>
    </LenisProvider>
  );
}
