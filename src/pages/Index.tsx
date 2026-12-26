import Hero3D from "@/components/Hero3D";
import Story from "@/components/Story";
import { HomeGraph } from "@/components/HomeGraph";
import Stats from "@/components/Stats";
import Featured from "@/components/Featured";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import About from "@/components/About";
import GitHubContributions from "@/components/GitHubContributions";
import Guestbook from "@/components/Guestbook";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <main className="flex min-h-[100dvh] flex-col">
      <Hero3D />
      <Story />
      <HomeGraph />
      <Stats />
      <Featured />
      <Skills />
      <Projects />
      <About />
      <section id="github" className="px-[var(--gut)] pb-[var(--sec)]">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-card p-6 shadow-card-sm md:p-10">
          <GitHubContributions username="1651-user" />
        </div>
      </section>
      <Guestbook />
      <Contact />
    </main>
  );
};

export default Index;
