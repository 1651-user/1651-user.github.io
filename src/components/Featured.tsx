import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Featured = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feat-copy > *", {
        y: 44,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".feat-visual", {
        y: 70,
        opacity: 0,
        rotate: 2,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section className="px-[var(--gut)] pb-[var(--sec)]">
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] border border-border bg-card p-8 shadow-card md:grid-cols-2 md:p-14"
      >
        <div className="feat-copy space-y-5">
          <p className="kicker">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
            </svg>
            Featured build
          </p>
          <h2 className="h-display">
            I built this at a{" "}
            <span className="font-serif font-normal italic">48-hour hackathon.</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            CareConnect took 1st place at the Sustainable Healthcare Hackathon — a healthcare
            platform with role-based dashboards and MQTT-based IoT monitoring for real-time
            patient vitals. React + Node.js on stage, Flutter in the doctors&apos; hands.
          </p>
          <div className="flex flex-wrap gap-8 pt-2">
            <div>
              <div className="font-display text-3xl text-primary">1st</div>
              <div className="text-sm text-muted-foreground">place, 2026</div>
            </div>
            <div>
              <div className="font-display text-3xl text-primary">48h</div>
              <div className="text-sm text-muted-foreground">build window</div>
            </div>
            <div>
              <div className="font-display text-3xl text-primary">4</div>
              <div className="text-sm text-muted-foreground">technologies</div>
            </div>
          </div>
          <a
            href="https://www.linkedin.com/posts/sravya-isukapatla-07776329b_winners-hackathon-careconnect-activity-7422522057453674497-bKta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            Read the story ↗
          </a>
        </div>

        <div className="feat-visual">
          <div className="overflow-hidden rounded-2xl border border-border bg-[#0d1b2a] shadow-card">
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/30 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-white/50">careconnect — live vitals</span>
            </div>
            <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_30%_20%,rgba(47,127,216,0.35),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(255,107,74,0.3),transparent_50%),linear-gradient(160deg,#0d1b2a,#111a2e)] p-6">
              <div className="absolute left-6 top-6 space-y-2">
                <div className="h-3 w-28 rounded-full bg-white/25" />
                <div className="h-3 w-20 rounded-full bg-white/15" />
              </div>
              <svg viewBox="0 0 300 80" className="absolute inset-x-6 bottom-16 h-20">
                <polyline
                  points="0,40 30,40 45,15 60,65 75,40 120,40 135,25 150,55 165,40 210,40 225,10 240,70 255,40 300,40"
                  fill="none"
                  stroke="#9fd3ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute bottom-5 right-6 rounded-full bg-[#ff6b4a] px-3 py-1 text-xs font-bold text-white">
                ● live
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
