import Hero from "@/components/home/hero/Hero";
import About from "@/components/home/about/About";
import Services from "@/components/home/services/Services";
import Projects from "@/components/home/projects/Projects";
import ExecutionSteps from "@/components/home/executionSteps/ExecutionSteps";
import NewsSection from "@/components/home/news/NewsSection";
import CooperationCTA from "@/components/home/cooperationCTA/CooperationCTA";
import HashScroll from "@/components/common/HashScroll";

export default function HomePage() {
  return (
    <main>
      <HashScroll />
      <Hero />
      <section id="about" className="scroll-mt-20">
        <About />
      </section>

      <section id="services" className="scroll-mt-20 ">
        <Services />
      </section>
      <section id="projects" className="scroll-mt-20">
        <Projects />
      </section>
      <section id="process" className="scroll-mt-20 ">
        <ExecutionSteps />
      </section>
      <section id="news" className="scroll-mt-20">
        <NewsSection />
      </section>
      <section id="contact" className="scroll-mt-20">
        <CooperationCTA />
      </section>
    </main>
  );
}
