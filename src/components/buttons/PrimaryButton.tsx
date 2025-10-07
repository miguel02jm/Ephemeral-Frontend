import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

interface Props extends HTMLMotionProps<"button"> {
  text?: string;
  icon?: ReactNode;
  className?: string;
}

export default function PrimaryButton({
  text,
  icon,
  className = "",
  ...rest
}: Props) {
  return (
    <motion.button
      {...rest}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded flex justify-center items-center cursor-pointer font-bold ${className}`}
    >
      {text ? text : icon}
    </motion.button>
  );
}
