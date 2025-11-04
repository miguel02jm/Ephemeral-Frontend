import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface Props extends HTMLMotionProps<"button"> {
  text?: string;
  icon?: ReactNode;
  className?: string;
}

export default function SecondaryButton({
  text,
  icon,
  className = "",
  ...rest
}: Props) {
  return (
    <motion.button
      {...rest}
      className={`flex justify-center items-center cursor-pointer px-6 py-2 rounded-full font-primary gap-2 border border-text-tertiary ${className}`}
      initial={{
        backgroundColor: "var(--bg-secondary)",
        color: "var(--text-primary)",
        boxShadow: "0 0 0px rgba(255, 255, 255, 0)",
      }}
      whileHover={{
        backgroundColor: "#ffffff",
        color: "var(--text-secondary)",
        boxShadow: "0 0 20px rgba(255, 255, 255, 0.6)",
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
    >
      {icon}
      {text}
    </motion.button>
  );
}
