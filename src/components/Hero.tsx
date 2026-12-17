import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrushWord from "@/components/BrushWord";
import { toggleTheme, isDark } from "@/lib/theme";
import heroBg from "@/assets/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const BADGES = [
  { label: "React · 2026", dot: "#61dafb", pos: "right-[16%] top-[30%]", delay: 1.15 },
  { label: "Flutter · 2024", dot: "#54c5f8", pos: "right-[8%] top-[52%]", delay: 1.3 },
  { label: "CareConnect · 1st place", dot: "#ff6b4a", pos: "left-[10%] top-[46%]", delay: 1.45 },
  { label: "IoT & MQTT", dot: "#ffd23f", pos: "left-[18%] top-[64%]", delay: 1.6 },
];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(isDark());
    const onChange = (e: Event) => setDark((e as CustomEvent<{ dark: boolean }>).detail.dark);
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-in", {
        y: 46,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });

      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -110,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "55% top",
          scrub: true,
        },
      });

      gsap.to(".hero-badge", {
        y: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "40% top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => () =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-[100svh] overflow-hidden bg-[#0b1220]">
      {/* Full-bleed art with parallax */}
      <div ref={bgRef} className="absolute inset-0 z-0 h-[118%]">
        <img
          src={heroBg}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(4,8,16,0.5),rgba(4,8,16,0.08)_42%,rgba(4,8,16,0.62))]" />
      </div>

      {/* Top bar */}
      <div className="relative z-20 flex items-start justify-between px-[var(--gut)] pt-6">
        <p className="hero-in text-lg font-semibold text-white drop-shadow md:text-xl">
          👋 hey, I&apos;m Sravya
        </p>
        <div className="hero-in flex items-center gap-2">
          <span className="pill">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to work
          </span>
          <button className="pill" onClick={toggleTheme}>
            {dark ? "🌙 Night" : "☀ Day"}
          </button>
        </div>
      </div>

      {/* Floating place-badges (jameschugh.com style) */}
      {BADGES.map((b) => (
        <span
          key={b.label}
          className={`hero-badge hero-in absolute z-10 hidden items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md md:inline-flex ${b.pos}`}
          style={{ animationDelay: `${b.delay}s` }}
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.dot }} />
          {b.label}
        </span>
      ))}

      {/* Headline */}
      <div
        ref={contentRef}
        className="relative z-20 flex min-h-[calc(100svh-160px)] flex-col justify-center px-[var(--gut)] pb-24"
      >
        <h1 className="hero-in max-w-[13ch] text-[clamp(2.75rem,7.5vw,6.5rem)] font-extrabold leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)]">
          Developing so nothing{" "}
          <BrushWord tone="sun" className="hl-strike font-serif italic font-normal">
            rage quits.
          </BrushWord>
        </h1>
        <p className="hero-in mt-6 max-w-xl text-lg font-medium text-white/85 drop-shadow md:text-2xl">
          Full-stack developer. IoT tinkerer who Googled her way here.
        </p>
        <div className="hero-in mt-8 flex flex-wrap gap-3">
          <button className="pill !bg-white !text-[#13233A] hover:!bg-white/90" onClick={scrollTo("projects")}>
            See the work ↗
          </button>
          <button className="pill" onClick={scrollTo("contact")}>
            Say hi
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-24 z-20 flex justify-center">
        <span className="hero-in pill !bg-black/40 text-white/90">
          <span className="inline-block animate-bounce">↓</span> scroll to fly in
        </span>
      </div>
    </section>
  );
};

export default Hero;
