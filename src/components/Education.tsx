import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    school: "VIT Chennai",
    degree: "B.Tech / Computer Science",
    period: "2022 - Present",
    avatarUrl: "/assets/hero-bg.jpg",
  },
  {
    school: "Senior Secondary School",
    degree: "12th Grade - Computer Science",
    period: "2020 - 2022",
    avatarUrl: "/assets/hero-bg.jpg",
  },
  {
    school: "Secondary School",
    degree: "10th Grade",
    period: "2018 - 2020",
    avatarUrl: "/assets/hero-bg.jpg",
  },
];

const Education = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-20 bg-background">
      <div className="page-container">
        <div className="glass-card p-6 md:p-8">
          <div className="space-y-6">
            <h2 ref={titleRef} className="text-2xl font-bold text-center text-white">
              Education.
            </h2>
            <div className="divide-y divide-border/20">
              {education.map((edu, id) => (
                <div
                  key={edu.school}
                  className="flex items-center gap-4 py-3 px-2 -mx-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer group"
                >
                  <Avatar className="size-10 border bg-background flex-shrink-0">
                    <AvatarImage src={edu.avatarUrl} alt={edu.school} className="object-contain" />
                    <AvatarFallback className="text-xs">{edu.school[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-foreground text-sm leading-tight">
                          {edu.school}
                        </h3>
                        <p className="text-muted-foreground text-xs mt-0.5 leading-snug">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
