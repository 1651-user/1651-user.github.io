import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import BlurFade from "@/components/magicui/BlurFade";
import { ProjectCard } from "@/components/ProjectCard";
import { Github, ExternalLink } from "lucide-react";
import Kicker from "@/components/Kicker";
import BrushWord from "@/components/BrushWord";

const BLUR_FADE_DELAY = 0.025;

interface Project {
  title: string;
  description: string;
  dates: string;
  tags: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "ShopLocal - E-commerce Platform",
    description:
      "Developed a full-stack e-commerce platform using React and Vite with a Supabase backend. Implemented authentication and server security using bcrypt and Helmet, and optimized frontend performance with interactive GSAP animations.",
    dates: "2026",
    tags: ["React", "Vite", "Supabase", "GSAP"],
    demo: "https://shoplocal-ecommerce.netlify.app/",
  },
  {
    title: "Hackathon - CareConnect",
    description:
      "Secured 1st place at the Sustainable Healthcare Hackathon. Built a healthcare platform using React, Node.js, and Flutter with role-based dashboards and MQTT-based IoT monitoring for real-time patient vitals.",
    dates: "Jan 2026",
    tags: ["React", "Node.js", "Flutter", "MQTT"],
    demo: "https://www.linkedin.com/posts/sravya-isukapatla-07776329b_winners-hackathon-careconnect-activity-7422522057453674497-bKta",
  },
  {
    title: "Cloud Deployment Project",
    description:
      "Containerized a web application using Docker for portable deployment. Implemented a REST API backend and static frontend architecture with a cloud-ready application structure suitable for AWS infrastructure.",
    dates: "2026",
    tags: ["Docker", "AWS", "REST API"],
  },
  {
    title: "Mobile App Development Intern",
    description:
      "Developed a cross-platform mobile application using Flutter and Dart, with Firebase as the backend. Designed to help users stay informed about upcoming events by providing real-time access to schedules, timings, and event details.",
    dates: "May - July 2024",
    tags: ["Flutter", "Dart", "Firebase", "Mobile Dev"],
  },
  {
    title: "NPTEL Ethical Hacking Certification",
    description:
      "Completed advanced coursework demonstrating proficiency in systematic vulnerability assessment and network defense strategies.",
    dates: "2024",
    tags: ["Ethical Hacking", "Cybersecurity", "Network Security"],
    demo: "https://www.linkedin.com/in/sravya-isukapatla-07776329b/details/certifications/",
  },
  {
    title: "AI/ML for Geodata Analysis (ISRO)",
    description:
      "Completed a 5-day online workshop on AI/ML for Geodata Analysis conducted by IIRS, ISRO, gaining practical experience in geo-data processing and satellite imagery analysis.",
    dates: "2024",
    tags: ["AI/ML", "ISRO", "Geospatial"],
    demo: "https://www.linkedin.com/in/sravya-isukapatla-07776329b/details/certifications/1767683827601/single-media-viewer/?profileId=ACoAAEiMfpsBYaIW8uJgk_NaxtfswOMc26v7cnk",
  },
  {
    title: "Drone Security Workshop",
    description:
      "Gained hands-on experience in penetration testing of UAS and securing RF/MAVLink communication protocols using Kali Linux.",
    dates: "2024",
    tags: ["Drone Security", "Kali Linux", "Penetration Testing"],
    demo: "https://www.linkedin.com/in/sravya-isukapatla-07776329b/details/certifications/1767682796930/single-media-viewer/?profileId=ACoAAEiMfpsBYaIW8uJgk_NaxtfswOMc26v7cnk",
  },
  {
    title: "Game Development Portfolio",
    description:
      "Built and deployed functional games (3D puzzle and 2D platformer), showcasing core game logic and physics implementation in Unity C#.",
    dates: "2023",
    tags: ["Unity", "C#", "Game Development"],
  },
  {
    title: "Model United Nations (MUN) Certification",
    description:
      "Completed a rigorous 2-day conference at VIT Chennai, sharpening skills in diplomacy, public speaking, and negotiation.",
    dates: "2023",
    tags: ["MUN", "Diplomacy", "Public Speaking"],
  },
];

const projectLinks = {
  github: <Github className="size-3" />,
  demo: <ExternalLink className="size-3" />,
};

const buildLinks = (project: Project) => {
  const links: { icon: React.ReactNode; type: string; href: string }[] = [];
  if (project.github) links.push({ ...projectLinks.github, type: "Code", href: project.github });
  if (project.demo)
    links.push({
      ...projectLinks.demo,
      type: project.demo.includes("linkedin.com") ? "Post" : "Demo",
      href: project.demo,
    });
  return links;
};

const Projects = () => {
  const [projectsExpanded, setProjectsExpanded] = useState(false);

  return (
    <section id="projects" className="px-[var(--gut)] pb-[var(--sec)]">
      <BlurFade delay={BLUR_FADE_DELAY * 24}>
        <div className="mx-auto max-w-6xl">
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-3">
                <Kicker label="Selected work" className="justify-center" />
                <h2 className="h-display text-center">
                  Check out my <BrushWord tone="coral">latest work.</BrushWord>
                </h2>
                <p className="font-serif italic text-lg text-muted-foreground md:text-xl max-w-lg mx-auto">
                  I&apos;ve worked on a variety of projects, from mobile apps to cybersecurity
                  workshops and full-stack platforms.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setProjectsExpanded(!projectsExpanded)}
                className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                {projectsExpanded ? "Hide projects" : "View projects"}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${projectsExpanded ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            <AnimatePresence>
              {projectsExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects.map((project, id) => (
                      <BlurFade key={project.title} delay={0.05 + id * 0.05}>
                        <ProjectCard
                          href={project.demo || project.github}
                          title={project.title}
                          description={project.description}
                          dates={project.dates}
                          tags={project.tags}
                          links={buildLinks(project)}
                        />
                      </BlurFade>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </BlurFade>
    </section>
  );
};

export default Projects;
