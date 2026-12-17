import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STORE_KEY = "sravya-wall";
const COLORS = ["#FFD23F", "#9FD3FF", "#FFB4A0", "#BDEBC0", "#D9CCFF"];

interface Note {
  id: number;
  text: string;
  color: string;
  rot: string;
}

const seed: Note[] = [
  { id: 1, text: "love the butterflies 🦋 — a friend", color: "#FFD23F", rot: "-2deg" },
  { id: 2, text: "ship it already — me", color: "#9FD3FF", rot: "2.5deg" },
];

const Guestbook = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [notes, setNotes] = useState<Note[]>(seed);
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) setNotes(JSON.parse(saved));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".wall-head", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const addNote = () => {
    const t = text.trim();
    if (!t) return;
    const next = [
      ...notes,
      {
        id: Date.now(),
        text: t.slice(0, 140),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: `${(Math.random() * 6 - 3).toFixed(1)}deg`,
      },
    ];
    setNotes(next);
    setText("");
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="wall" className="px-[var(--gut)] pb-[var(--sec)]">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className="wall-head mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-6">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
              </svg>
              Guestbook
            </p>
            <h2 className="h-display">
              Before you leave,{" "}
              <span className="font-serif font-normal italic">leave a note.</span>
            </h2>
          </div>

          <div className="wall-head w-full max-w-md">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) addNote();
              }}
              maxLength={140}
              placeholder="Say hi, leave a thought, or roast the design…"
              className="h-24 w-full resize-none rounded-2xl border border-border bg-card p-4 text-sm outline-none ring-ring placeholder:text-muted-foreground focus:ring-2"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{text.length}/140</span>
              <button
                onClick={addNote}
                disabled={!text.trim()}
                className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 disabled:opacity-40"
              >
                Pin it 📌
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {notes.map((n) => (
            <div
              key={n.id}
              className="sticky-note flex min-h-36 items-center justify-center break-words p-5 text-center font-hand text-lg leading-snug"
              style={{ ["--note" as string]: n.color, ["--rot" as string]: n.rot }}
            >
              {n.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guestbook;
