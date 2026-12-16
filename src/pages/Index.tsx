import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Education from "@/components/Education";

const Index = () => {
  return (
    <main className="flex flex-col min-h-[100dvh] py-section-lg space-y-6">
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
};

export default Index;
