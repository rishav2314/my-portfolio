import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <div className="relative z-[1]">
        <div className="ticker overflow-hidden border-y border-[#1d241e]/10 bg-[var(--accent)] py-3.5 text-[#172016] sm:py-4">
          <div className="ticker-track flex w-max" aria-hidden="true">
            {[0, 1].map((repeat) => (
              <div key={repeat} className="flex shrink-0 items-center gap-6 px-3 sm:gap-9 sm:px-5">
                {["Python", "Flask", "PostgreSQL", "Docker", "Kubernetes", "Jenkins", "Scalable APIs"].map((item) => (
                  <span key={item} className="flex items-center gap-6 font-mono text-[10px] font-medium uppercase tracking-[.16em] sm:gap-9 sm:text-xs">
                    {item}
                    <span className="text-sm" aria-hidden="true">✳</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
