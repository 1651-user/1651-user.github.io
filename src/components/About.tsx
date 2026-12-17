import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NOTES = [
  { text: "Chai over coffee, always ☕", note: "#FFD23F", rot: "-3deg" },
  { text: "Debugged MQTT at 2am. Regretted nothing.", note: "#9FD3FF", rot: "2deg" },
  { text: "CTF player on weekends 🛡️", note: "#FFB4A0", rot: "-2deg" },
  { text: "Flutter + Firebase tinkerer", note: "#BDEBC0", rot: "3deg" },
  { text: "1st place, Sustainable Healthcare Hackathon", note: "#D9CCFF", rot: "-1.5deg" },
  { text: "Will refactor your legacy code (probably)", note: "#FFD23F", rot: "2.5deg" },
  { text: "Believes sensors deserve better dashboards", note: "#9FD3FF", rot: "-2.5deg" },
  { text: "Theoretical CS nerd, unashamed", note: "#FFB4A0", rot: "1.5deg" },
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".chaos-note", {
        y: 60,
        opacity: 0,
        scale: 0.85,
        duration: 0.55,
        ease: "back.out(1.7)",
        stagger: 0.07,
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="px-[var(--gut)] pb-[var(--sec)]">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="kicker mb-6">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
          </svg>
          Off the clock
        </p>
        <h2 className="h-display mb-4">
          Calculated <span className="font-serif font-normal italic">chaos.</span>
        </h2>
        <p className="mb-10 max-w-2xl font-serif text-xl italic text-muted-foreground">
          Hi, I&apos;m Sravya. Not the work version.
        </p>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {NOTES.map((n) => (
            <div
              key={n.text}
              className="chaos-note sticky-note flex min-h-40 items-center justify-center p-5 text-center font-hand text-lg leading-snug"
              style={{ ["--note" as string]: n.note, ["--rot" as string]: n.rot }}
            >
              {n.text}
            </div>
          ))}
        </div>

        <div className="mt-10 grid max-w-4xl gap-5 text-muted-foreground md:grid-cols-2">
          <p className="leading-relaxed">
            Computer Science student with experience in full-stack development, IoT systems,
            and real-time data processing. Python, JavaScript, Dart — and backend work that
            scales past the demo.
          </p>
          <p className="leading-relaxed">
            When I&apos;m not coding: hackathons, open source, and algorithmic problem-solving
            — from ACM India Winter School workshops to IoT pipelines that turn sensor
            streams into real-time dashboards.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
