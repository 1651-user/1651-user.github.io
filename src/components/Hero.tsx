import { Button } from "@/components/ui/button";
import { Download, ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitle1Ref = useRef<HTMLParagraphElement>(null);
  const subtitle2Ref = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        scale: 0.8,
      })
        .from([subtitle1Ref.current, subtitle2Ref.current], {
          x: -50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
        }, "-=0.5")
        .from(descRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8,
        }, "-=0.4")
        .from(buttonsRef.current?.children || [], {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
        }, "-=0.3")
        .from(arrowRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.6,
        }, "-=0.3");

      gsap.to(arrowRef.current, {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0" />

      <div className="relative z-10 page-container">
        <div className="glass-card hero-glass overflow-hidden">
          <div className="w-full py-8 md:py-12">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="relative">
                <div className="absolute -inset-1 bg-primary/20 rounded-full blur-md"></div>
                <div className="relative size-28 md:size-32 border-2 border-white/60 shadow-2xl rounded-full overflow-hidden bg-card">
                  <img
                    src="/assets/portfolio-hero.jpg.jpeg"
                    alt="Sravya Isukapatla"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 max-w-3xl">
                <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground via-foreground to-foreground/60">
                  Hi, I'm <span className="text-primary">Sravya.</span>
                </h1>
                <p className="text-sm md:text-base text-muted-foreground/70 font-light tracking-wide">
                  Sravya Isukapatla
                </p>
              </div>

              <p ref={descRef} className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
                Crafting beautiful, user-centric interfaces with modern web technologies
              </p>

              <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="hero"
                  size="lg"
                  onClick={scrollToProjects}
                >
                  View My Work
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                >
                  <a href="/pdfs/sravya_resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={arrowRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ArrowDown className="w-6 h-6 text-primary-foreground" />
      </div>
    </section>
  );
};

export default Hero;
