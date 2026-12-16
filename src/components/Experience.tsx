import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

gsap.registerPlugin(ScrollTrigger);

const technicalExperience = [
  {
    company: "ONGC",
    title: "Mobile App Development Intern",
    period: "May 2024 - July 2024",
    location: "India",
    avatarUrl: "/assets/hero-bg.jpg",
    bullets: [
      "Developed a cross-platform mobile application using Flutter and Dart with Firebase backend",
      "Real-time access to event schedules, timings, and details for users",
    ],
  },
  {
    company: "ISRO / IIRS",
    title: "AI/ML for Geodata Analysis Workshop",
    period: "2024",
    location: "India",
    avatarUrl: "/assets/hero-bg.jpg",
    bullets: [
      "5-day online workshop on AI/ML for Geodata Analysis",
      "Practical experience in geo-data processing and satellite imagery analysis",
    ],
  },
  {
    company: "Drone Security",
    title: "UAS Penetration Testing Workshop",
    period: "2024",
    location: "India",
    avatarUrl: "/assets/hero-bg.jpg",
    bullets: [
      "Hands-on penetration testing of Unmanned Aerial Systems",
      "Securing RF/MAVLink communication protocols using Kali Linux",
    ],
  },
];

const Education = [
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
];

const Experience = () => {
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
    <section ref={sectionRef} id="work" className="py-20 bg-background">
      <div className="page-container">
        <div className="glass-card p-6 md:p-8">
          <div className="space-y-6">
            <h2 ref={titleRef} className="text-2xl font-bold text-center text-white">
              Cool Places I Worked At.
            </h2>
            <div className="divide-y divide-border/20">
              {technicalExperience.map((work, id) => (
                <div
                  key={work.company}
                  className="flex items-center gap-4 py-3 px-2 -mx-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer group"
                >
                  <Avatar className="size-10 border bg-background flex-shrink-0">
                    <AvatarImage src={work.avatarUrl} alt={work.company} className="object-contain" />
                    <AvatarFallback className="text-xs">{work.company[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-foreground text-sm leading-tight">
                          {work.company}
                        </h3>
                        <p className="text-muted-foreground text-xs mt-0.5 leading-snug">
                          {work.title}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {work.period}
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

export default Experience;
