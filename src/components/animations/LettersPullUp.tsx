import { motion, type Variants } from "framer-motion";
import { cn } from "../../core/lib/utils";
import { useState, useEffect } from "react";

interface LettersPullUpProps {
  text: string;
  className?: string;
}

export function LettersPullUp({ text, className = "" }: LettersPullUpProps) {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);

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
    <motion.div
      variants={container}
      initial="initial"
      whileHover={!isTouch ? "hover" : undefined}
      className="cursor-pointer"
    >
      {splittedText.map((char, i) => (
        <motion.span
          key={i}
          variants={letter}
          className={cn(
            "inline-block font-secondary text-text-primary",
            className,
          )}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}
