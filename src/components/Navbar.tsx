import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Home, Sparkles, Mail, Github, Linkedin, Moon, Sun, Fish } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navbarItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/#projects", icon: Sparkles, label: "Projects" },
  { href: "/#contact", icon: Mail, label: "Contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/1651-user",
    icon: Github,
    navbar: true,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sravya-isukapatla-07776329b",
    icon: Linkedin,
    navbar: true,
  },
];

export default function Navbar() {
  const [isAquariumActive, setIsAquariumActive] = useState(false);
  const [isDark, setIsDark] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
      <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-gradient-to-t from-background/80 to-transparent backdrop-blur-md"></div>
      <div className="glass-navbar z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-2 rounded-2xl transform-gpu">
        {navbarItems.map((item) => (
          <Tooltip key={item.href}>
            <TooltipTrigger asChild>
              <a
                href={item.href}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-12 rounded-xl hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-200"
                )}
              >
                <item.icon className="size-4" />
              </a>
            </TooltipTrigger>
            <TooltipContent className="glass-card border-none">
              <p>{item.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
        <Separator orientation="vertical" className="h-full opacity-30 mx-1" />
        {socialLinks.map((social) => (
          <Tooltip key={social.name}>
            <TooltipTrigger asChild>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-12 rounded-xl hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-200"
                )}
              >
                <social.icon className="size-4" />
              </a>
            </TooltipTrigger>
            <TooltipContent className="glass-card border-none">
              <p>{social.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
        <Separator orientation="vertical" className="h-full py-2 opacity-30 mx-1" />
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => setIsAquariumActive(!isAquariumActive)}
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-12 rounded-xl transition-all duration-200",
                isAquariumActive
                  ? "bg-blue-400/30 dark:bg-blue-500/30 shadow-lg shadow-blue-400/20"
                  : "hover:bg-white/50 dark:hover:bg-white/10"
              )}
            >
              <Fish className="size-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent className="glass-card border-none">
            <p>{isAquariumActive ? "Hide Aquarium" : "Show Aquarium"}</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => {
                setIsDark(!isDark);
                if (isDark) {
                  document.documentElement.classList.remove("dark");
                } else {
                  document.documentElement.classList.add("dark");
                }
              }}
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-12 rounded-xl transition-all duration-200"
              )}
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </TooltipTrigger>
          <TooltipContent className="glass-card border-none">
            <p>Theme</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
