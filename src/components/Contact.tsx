import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Linkedin, Github } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { name: "Email", href: "mailto:sravyaisukapatla@gmail.com", icon: Mail },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sravya-isukapatla-07776329b", icon: Linkedin },
  { name: "GitHub", href: "https://github.com/1651-user", icon: Github },
];

const Contact = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".foot-line", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-border bg-card px-[var(--gut)] pb-16 pt-[var(--sec)]"
    >
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="foot-line kicker mb-8 justify-center">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
          </svg>
          Say hello
        </p>

        <h2 className="foot-line h-display mx-auto max-w-3xl text-[clamp(2.5rem,6.5vw,5rem)]">
          Let&apos;s make something nobody{" "}
          <span className="font-serif font-normal italic">rage quits.</span>
        </h2>

        <div className="foot-line mt-10 flex flex-wrap justify-center gap-3">
          {LINKS.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target={l.name !== "Email" ? "_blank" : undefined}
              rel={l.name !== "Email" ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-card-sm"
            >
              <l.icon className="h-4 w-4" />
              {l.name}
            </a>
          ))}
        </div>

        <p className="foot-line mt-12 text-sm text-muted-foreground">
          © 2026 Sravya Isukapatla · Built with React, GSAP & too much chai
        </p>
      </div>

      {/* soft cloud glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(159,211,255,0.25),transparent_65%)]" />
    </footer>
  );
};

export default Contact;
