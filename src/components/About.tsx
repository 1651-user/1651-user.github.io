import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 90%",
          once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          once: true,
        },
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-background">
      <div className="page-container">
        <div className="glass-card p-6 md:p-8">
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-3">
              <h2 ref={titleRef} className="text-2xl font-bold text-center text-white">
                About Me
              </h2>
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                {expanded ? "Hide" : "Read more"}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {expanded && (
              <div className="space-y-4 pt-2">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a passionate Frontend Developer and Designer with a strong foundation in Computer Science.
                  My journey spans across web development, cybersecurity, AI/ML, and data visualization, with hands-on experience
                  in building user-centric applications that blend functionality with beautiful design.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From developing full-stack web applications to securing drone systems and building machine learning models,
                  I thrive on creating solutions that make a real-world impact. I believe great design isn't just about aesthetics—it's
                  about creating intuitive experiences that users love.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
