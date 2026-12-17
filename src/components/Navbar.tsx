import { buttonVariants } from "@/components/ui/button";
import { Dock, DockIcon } from "@/components/magicui/Dock";
import { Butterflies } from "@/components/Butterflies";
import { Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ButterflyGlyph = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 12c1.6-3.2 4.4-6.8 7.4-6.3 2.6.5 3.1 4.1 1.1 6.2-1.4 1.5-4.2 1.9-8.5.6z" />
    <path d="M12 12c-1.6-3.2-4.4-6.8-7.4-6.3-2.6.5-3.1 4.1-1.1 6.2 1.4 1.5 4.2 1.9 8.5.6z" />
    <path d="M12 13.4c1.4 2.7 3.8 5.8 6.5 5.4 2.3-.4 2.7-3.6.9-5.4-1.3-1.3-3.7-1.6-7.4-.1z" />
    <path d="M12 13.4c-1.4 2.7-3.8 5.8-6.5 5.4-2.3-.4-2.7-3.6-.9-5.4 1.3-1.3 3.7-1.6 7.4-.1z" />
    <rect x="11.35" y="6.5" width="1.3" height="12" rx="0.65" />
  </svg>
);

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#story", label: "Story" },
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [butterfliesOn, setButterfliesOn] = useState(true);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const ids = navItems.map((i) => i.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
      <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-gradient-to-t from-background/80 to-transparent backdrop-blur-md"></div>
      <Dock className="glass-navbar z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center gap-1 px-2 rounded-full border-border/60 transform-gpu">
        {navItems.map((item) => (
          <DockIcon key={item.href}>
            <a
              href={item.href}
              className={cn(
                "flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-all duration-300",
                active === item.href
                  ? "bg-foreground text-background shadow-card-sm"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              )}
            >
              {item.label}
            </a>
          </DockIcon>
        ))}
        <DockIcon>
          <a
            href="https://github.com/1651-user"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-10 gap-1.5 rounded-full px-4 font-semibold"
            )}
          >
            <Github className="h-4 w-4" />
            GitHub ↗
          </a>
        </DockIcon>
        <DockIcon>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setButterfliesOn(!butterfliesOn)}
            aria-label={butterfliesOn ? "Hide butterflies" : "Show butterflies"}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200",
              butterfliesOn
                ? "bg-sky-400/30 dark:bg-sky-400/30 shadow-lg shadow-sky-400/20"
                : "text-foreground/60 hover:bg-muted"
            )}
          >
            <ButterflyGlyph className="h-4 w-4" />
          </motion.button>
        </DockIcon>
      </Dock>

      <Butterflies isActive={butterfliesOn} />
    </div>
  );
}
