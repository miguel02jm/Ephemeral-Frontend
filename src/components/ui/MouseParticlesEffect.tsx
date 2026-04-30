import { useMemo } from "react";
import { Particles, initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

initParticlesEngine(async (engine) => {
  await loadSlim(engine);
});

interface MouseParticlesProps {
  className?: string;
  particleCount?: number;
  baseOpacity?: number;
  hoverOpacity?: number;
}

export default function MouseParticlesEffect({
  className = "",
  particleCount = 200,
  baseOpacity = 0.3,
  hoverOpacity = 0.9,
}: MouseParticlesProps) {
  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      particles: {
        number: { value: particleCount },
        color: { value: "#f54e00" },
        shape: { type: "circle" as const },
        size: {
          value: { min: 1.5, max: 3 },
          random: { enable: true, minimumValue: 1.5 },
        },
        opacity: {
          value: baseOpacity,
          random: {
            enable: true,
            minimumValue: baseOpacity * 0.4,
            maximumValue: baseOpacity,
          },
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none" as const,
          random: true,
          straight: false,
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" as const },
          onClick: { enable: true, mode: "push" as const },
        },
        modes: {
          grab: {
            distance: 100,
            links: { opacity: hoverOpacity, color: "#f54e00", width: 1 },
          },
          push: { quantity: 4 },
        },
      },
      background: { color: "transparent" },
      detectRetina: true,
    }),
    [particleCount, baseOpacity, hoverOpacity],
  );

  return (
    <Particles
      id="mouse-particles"
      options={options}
      className={`absolute inset-0 h-full w-full pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
