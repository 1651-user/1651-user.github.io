import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 9, suffix: "", label: "projects shipped" },
  { value: 1, suffix: "st", label: "hackathon finish" },
  { value: 6, suffix: "+", label: "certifications" },
  { value: 3, suffix: "+", label: "years building" },
];

const Stats = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-card", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });

      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.value || 0);
        const suffix = el.dataset.suffix || "";
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.n)}${suffix}`;
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section className="px-[var(--gut)] pb-[var(--sec)]">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="kicker mb-6">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
          </svg>
          Receipts
        </p>
        <h2 className="h-display mb-12 max-w-3xl">
          Things I shipped, and the{" "}
          <span className="font-serif font-normal italic">numbers they moved.</span>
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="stat-card rounded-3xl border border-border bg-card p-6 shadow-card-sm md:p-8"
            >
              <div
                className="stat-num font-display text-5xl leading-none tracking-wide text-primary md:text-6xl"
                data-value={s.value}
                data-suffix={s.suffix}
              >
                0{s.suffix}
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground md:text-base">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
