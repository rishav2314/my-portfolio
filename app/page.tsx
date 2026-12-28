import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PortfolioEffects from "@/components/PortfolioEffects";

export default function Home() {
  return (
    <>
      <PortfolioEffects />
      <Navbar />
      <main id="top" className="relative z-10 pt-24 pb-28">
        <Hero />
        <section aria-label="Core technologies" className="marquee-container glass-surface overflow-hidden border-y border-subtle-dynamic py-4">
          <div className="marquee-track font-mono text-xs uppercase tracking-wider text-muted-dynamic sm:text-sm" aria-hidden="true">
            {[0, 1].map((repeat) => (
              <div key={repeat} className="flex shrink-0 gap-4">
                {["Kubernetes", "Docker", "AWS · EC2 · S3 · Lambda", "Azure", "Terraform", "Jenkins CI/CD", "Python · Flask", "PostgreSQL · Patroni", "Prometheus · Grafana · Loki", "Redis Sentinel · Celery", "Trivy · SonarQube · VAPT"].map((tech, index) => (
                  <span key={tech} className={`rounded-full border border-subtle-dynamic px-4 py-1.5 ${index % 2 ? "text-accent-dynamic" : ""}`}>{tech}</span>
                ))}
              </div>
            ))}
          </div>
        </section>
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
