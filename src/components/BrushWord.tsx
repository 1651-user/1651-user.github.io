import { useInView } from "framer-motion";
import { useRef } from "react";

type Tone = "sun" | "sky" | "coral" | "lilac" | "mint";

interface Props {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}

export const BrushWord = ({ children, tone = "sun", className = "" }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <span ref={ref} className={`hl b-${tone} ${inView ? "on" : ""} ${className}`}>
      {children}
    </span>
  );
};

export default BrushWord;
