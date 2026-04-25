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

    element.style.color = initialColor;
    element.style.transition = "none";

    const startTime = setTimeout(() => {
      element.style.transition = `mask-position ${duration}s ease-in-out, color ${duration}s ease-in-out`;
      element.style.color = fillColor;
      element.style.maskImage = gradient;
      element.style.maskSize = "200% 100%";
      element.style.maskPosition = "100% 0";
      element.style.maskRepeat = "no-repeat";
      element.style.webkitMaskImage = gradient;
      element.style.webkitMaskSize = "200% 100%";
      element.style.webkitMaskPosition = "100% 0";
      element.style.webkitMaskRepeat = "no-repeat";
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