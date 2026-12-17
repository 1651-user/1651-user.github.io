import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT = [
  "Computer",
  "Science",
  "student",
  "with",
  "a",
  "soft",
  "spot",
  "for",
  "systems",
  "that",
  "talk",
  "to",
  "each",
  "other",
  "—",
  "web",
  "apps",
  "by",
  "day,",
  "sensor",
  "pipelines",
  "by",
  "night.",
];

const Story = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".tell .w");
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 72%",
        end: "bottom 55%",
        scrub: 0.6,
        onUpdate: (self) => {
          const lit = Math.floor(self.progress * words.length);
          words.forEach((w, i) => w.classList.toggle("lit", i <= lit));
        },
      });

      gsap.from(".story-fade", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="px-[var(--gut)] py-[var(--sec)]">
      <div ref={ref} className="mx-auto max-w-5xl">
        <p className="story-fade kicker mb-8">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
          </svg>
          The short version
        </p>

        <p className="tell h-display text-foreground">
          {STATEMENT.map((word, i) => (
            <span key={i} className="w">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="story-fade mt-10 grid gap-6 md:grid-cols-2">
          <p className="font-serif text-xl leading-relaxed text-muted-foreground italic">
            I like the moment a bunch of sensors, a backend, and a screen finally agree with
            each other — and nothing catches fire.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Python, JavaScript, Dart, Node.js, MQTT, containerized apps. Interested in backend
            engineering, cloud, distributed systems, and the theory underneath all of it. When
            I&apos;m not coding: hackathons, open source, and algorithmic problem-solving.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Story;
