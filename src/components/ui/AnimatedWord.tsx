import { useEffect, useRef } from "react";
import { useInView } from "motion/react";

interface AnimatedWordProps {
  text: string;
  className?: string;
  initialColor?: string;
  fillColor?: string;
  delay?: number;
  duration?: number;
}

export function AnimatedWord({
  text,
  className = "",
  initialColor = "currentColor",
  fillColor = "#f54e00",
  delay = 0,
  duration = 0.6,
}: AnimatedWordProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!elementRef.current || !isInView) return;

    const element = elementRef.current;
    const gradient = `linear-gradient(90deg, ${fillColor} 0%, ${fillColor} 100%)`;

    element.style.cssText = `color: ${initialColor}; transition: none`;

    const startTime = setTimeout(() => {
      element.style.cssText = `
        transition: mask-position ${duration}s ease-in-out, color ${duration}s ease-in-out;
        color: ${fillColor};
        mask-image: ${gradient};
        mask-size: 200% 100%;
        mask-position: 100% 0;
        mask-repeat: no-repeat;
        -webkit-mask-image: ${gradient};
        -webkit-mask-size: 200% 100%;
        -webkit-mask-position: 100% 0;
        -webkit-mask-repeat: no-repeat;
      `;
    }, delay * 1000);

    return () => clearTimeout(startTime);
  }, [delay, duration, fillColor, initialColor, isInView]);

  return (
    <span ref={containerRef}>
      <span ref={elementRef} className={className}>
        {text}
      </span>
    </span>
  );
}