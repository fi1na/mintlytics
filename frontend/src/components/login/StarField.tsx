import { useMemo } from "react";

const STAR_COUNT = 80;

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function generateStars(): Star[] {
  return Array.from({ length: STAR_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 4,
    opacity: Math.random() * 0.7 + 0.3,
  }));
}

const STYLES = `
  @keyframes twinkle {
    0%, 100% { opacity: 0.1; transform: scale(0.8); }
    50%       { opacity: 1;   transform: scale(1.2); }
  }
  @keyframes twinkle-slow {
    0%, 100% { opacity: 0.2; transform: scale(0.9); }
    50%       { opacity: 0.8; transform: scale(1.3); }
  }
`;

export default function StarField() {
  const stars = useMemo(() => generateStars(), []);

  return (
    <>
      <style>{STYLES}</style>
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animation: `${star.size > 2.5 ? "twinkle-slow" : "twinkle"} ${star.duration}s ease-in-out ${star.delay}s infinite`,
              boxShadow:
                star.size > 2
                  ? `0 0 ${star.size * 3}px ${star.size}px rgba(167,139,250,0.4)`
                  : "none",
            }}
          />
        ))}
      </div>
    </>
  );
}
