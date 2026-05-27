import { m, type Variants } from "motion/react";
import { cn } from "../../core/lib/utils";

interface LettersPullUpProps {
  text: string;
  className?: string;
}

export function LettersPullUp({ text, className = "" }: LettersPullUpProps) {
  const isTouch =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none)").matches;

  const splittedText = text.split("");

  const container: Variants = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const letter: Variants = {
    initial: { opacity: 1 },
    hover: {
      y: -8,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 10 },
    },
  };

  return (
    <m.div
      variants={container}
      initial="initial"
      whileHover={!isTouch ? "hover" : undefined}
      className="cursor-pointer"
    >
      {splittedText.map((char, i) => (
        <m.span
          key={`${i}-${char}`}
          variants={letter}
          className={cn(
            "inline-block font-secondary text-text-primary",
            className,
          )}
        >
          {char === " " ? "\u00A0" : char}
        </m.span>
      ))}
    </m.div>
  );
}
