import { Dock, DockIcon } from "@/components/magicui/Dock";
import { Butterflies } from "@/components/Butterflies";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#story", label: "Story" },
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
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
      <Dock className="glass-navbar z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center gap-1 px-3 rounded-full border-border/60 transform-gpu">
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
      </Dock>

      <Butterflies isActive />
    </div>
  );
}
