import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Grid3X3, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Kicker from "@/components/Kicker";

interface TechItem {
  name: string;
  logo: string;
}

interface TechCategory {
  category: string;
  subcategories?: {
    name: string;
    items: TechItem[];
  }[];
  items?: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    category: "Frontend Development",
    subcategories: [
      {
        name: "Languages",
        items: [
          { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
          { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
          { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        ]
      },
      {
        name: "Frameworks",
        items: [
          { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
          { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg" },
          { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
          { name: "Framer Motion", logo: "https://cdn.worldvectorlogo.com/logos/framer-motion.svg" },
        ]
      }
    ]
  },
  {
    category: "Backend & Tools",
    subcategories: [
      {
        name: "Backend",
        items: [
          { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg" },
          { name: "Flask", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
          { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
          { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
          { name: "Supabase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
          { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
          { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
        ]
      },
      {
        name: "Languages",
        items: [
          { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
          { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
        ]
      }
    ]
  },
  {
    category: "AI/ML & Data",
    items: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
    ]
  },
  {
    category: "Cloud, DevOps & IoT",
    items: [
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
          { name: "MQTT", logo: "https://cdn.simpleicons.org/mqtt/2f7fd8" },
    ]
  },
  {
    category: "Other",
    items: [
      { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
      { name: "Dart", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
      { name: "Unity", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg" },
      { name: "Kali Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kali/kali-original.svg" },
    ]
  }
];

const technicalInterests = [
  "Cloud Computing",
  "Backend Systems",
  "Distributed Systems",
  "DevOps",
  "IoT Platforms",
  "Algorithms and Theoretical Computer Science",
];

const allTechItems: TechItem[] = techCategories.flatMap(category =>
  category.subcategories
    ? category.subcategories.flatMap(sub => sub.items)
    : category.items || []
);

const TechItem = ({ tech, showName = false }: { tech: TechItem; showName?: boolean }) => {
  return (
    <div className={`flex ${showName ? 'flex-col' : ''} items-center justify-center ${showName ? 'p-4' : 'mx-6'} group`}>
      <div className={`relative ${showName ? 'w-16 h-16' : 'w-12 h-12'} transition-all duration-300 group-hover:scale-110 opacity-70 hover:opacity-100`}>
        <img
          src={tech.logo}
          alt={`${tech.name} logo`}
          className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      </div>
      {showName && (
        <span className="text-xs font-medium text-muted-foreground text-center mt-2 whitespace-nowrap">
          {tech.name}
        </span>
      )}
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showAll, setShowAll] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  const duplicatedTechStack = [...allTechItems, ...allTechItems];

  return (
    <section ref={ref} id="tech-stack" className="px-[var(--gut)] pb-[var(--sec)]">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <Kicker label="Tools of the trade" />
            <h2 className="h-display text-center">
              Things I build <span className="font-serif font-normal italic">with.</span>
            </h2>
            <p className="font-serif italic text-lg text-muted-foreground max-w-md mx-auto">
              Languages, frameworks and platforms I reach for.
            </p>
          </div>

          {!showAll ? (
            <>
              <div className="relative w-full overflow-hidden py-8">
                <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background via-background/80 to-transparent" />
                <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background via-background/80 to-transparent" />

                <motion.div
                  className="flex items-center"
                  animate={{
                    x: [0, "-50%"],
                  }}
                  transition={{
                    x: {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 28,
                      ease: "linear",
                    },
                  }}
                >
                  {duplicatedTechStack.map((tech, index) => (
                    <TechItem key={`${tech.name}-${index}`} tech={tech} />
                  ))}
                </motion.div>
              </div>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowAll(true)}
                  className="h-10 w-10"
                  title="Show all technologies"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="max-w-6xl mx-auto py-8 space-y-12">
                {techCategories.map((category, categoryIndex) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: categoryIndex * 0.1 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-bold text-center">
                      {category.category}
                    </h3>

                    {category.subcategories ? (
                      <div className="space-y-8">
                        {category.subcategories.map((subcategory, subIndex) => (
                          <div key={subcategory.name} className="space-y-4">
                            <h4 className="text-lg font-semibold text-muted-foreground text-center">
                              {subcategory.name}
                            </h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
                              {subcategory.items.map((tech, techIndex) => (
                                <motion.div
                                  key={tech.name}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: (categoryIndex * 0.1) + (subIndex * 0.05) + (techIndex * 0.03) }}
                                >
                                  <TechItem tech={tech} showName={true} />
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
                        {category.items?.map((tech, techIndex) => (
                          <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: (categoryIndex * 0.1) + (techIndex * 0.03) }}
                          >
                            <TechItem tech={tech} showName={true} />
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowAll(false)}
                  className="h-10 w-10"
                  title="Back to scrolling view"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2 pt-6 border-t border-border/20 max-w-4xl mx-auto">
            <span className="w-full text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Technical Interests
            </span>
            {technicalInterests.map((interest) => (
              <Badge key={interest} variant="secondary" className="px-3 py-1 text-xs">
                {interest}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
