import { useEffect, useState } from "react";
import BlurFade from "@/components/magicui/BlurFade";
import Kicker from "@/components/Kicker";
import BrushWord from "@/components/BrushWord";

interface ContributionDay {
  date: string;
  count: number;
}

interface GitHubContributionsProps {
  username: string;
  delay?: number;
}

// Sky-blue color scale (matching brand color #2f7fd8)
const getLevelColor = (count: number): string => {
  if (count === 0) return "hsl(var(--muted))";
  if (count <= 3) return "#e3f2ff";
  if (count <= 6) return "#bfe2ff";
  if (count <= 9) return "#93c9ff";
  return "#2f7fd8";
};

const skySwatches = ["#e3f2ff", "#bfe2ff", "#93c9ff", "#2f7fd8"];

export const GitHubContributions = ({ username, delay = 0 }: GitHubContributionsProps) => {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
        );
        if (!response.ok) throw new Error("Failed to fetch contributions");
        const data = await response.json();
        const days: ContributionDay[] = (data.contributions || []).map(
          (day: { date: string; count: number }) => ({
            date: day.date,
            count: day.count,
          })
        );
        if (days.length === 0) throw new Error("No contribution data");
        setContributions(days);
      } catch (error) {
        console.error("Error fetching GitHub contributions:", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, [username]);

  if (loading) {
    return (
      <BlurFade delay={delay}>
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </BlurFade>
    );
  }

  const renderContributionGraph = () => {
    const days = contributions.slice(-365);
    const weeks: ContributionDay[][] = [];

    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    return (
      <div className="flex gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((day, dayIndex) => (
              <div
                key={dayIndex}
                className="w-3 h-3 rounded-sm transition-transform hover:scale-125"
                style={{ backgroundColor: getLevelColor(day.count) }}
                title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  return (
    <BlurFade delay={delay}>
      <div className="space-y-6 w-full py-4">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Kicker label="Coding streak" className="justify-center" />
            <h2 className="h-display text-center">
              My GitHub <BrushWord tone="sky">Activity.</BrushWord>
            </h2>
            <p className="font-serif italic text-lg text-muted-foreground">
              Here&apos;s my contribution graph showing my coding activity over the past year.
            </p>
          </div>
        </div>

        {failed ? (
          <div className="flex justify-center items-center h-32">
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4"
            >
              View my activity on GitHub →
            </a>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: "hsl(var(--muted))" }}
                ></div>
                <span className="text-sm text-muted-foreground">Less</span>
              </div>
              <div className="flex items-center gap-1">
                {skySwatches.map((color, index) => (
                  <div
                    key={index}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">More</span>
            </div>

            <div className="w-full overflow-x-auto pb-2">
              <div className="flex justify-center min-w-max px-4">
                {renderContributionGraph()}
              </div>
            </div>
          </>
        )}
      </div>
    </BlurFade>
  );
};

export default GitHubContributions;
