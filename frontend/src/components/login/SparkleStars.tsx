const SPARKLES = [
  { x: 10, y: 15, size: 20, delay: 0.0 },
  { x: 85, y: 10, size: 14, delay: 1.5 },
  { x: 92, y: 70, size: 18, delay: 0.8 },
  { x: 8, y: 80, size: 12, delay: 2.2 },
  { x: 50, y: 5, size: 16, delay: 1.0 },
  { x: 75, y: 90, size: 10, delay: 3.0 },
  { x: 20, y: 90, size: 14, delay: 0.5 },
];

const STYLES = `
  @keyframes float {
    0%, 100% { transform: translateY(0px);  }
    50%       { transform: translateY(-8px); }
  }
  @keyframes twinkle-slow {
    0%, 100% { opacity: 0.2; transform: scale(0.9); }
    50%       { opacity: 0.8; transform: scale(1.3); }
  }
`;

const SPARKLE_PATH =
  "M12 0 L13.5 10.5 L24 12 L13.5 13.5 L12 24 L10.5 13.5 L0 12 L10.5 10.5 Z";

export default function SparkleStars() {
  return (
    <>
      <style>{STYLES}</style>
      <div className="absolute inset-0 pointer-events-none">
        {SPARKLES.map((s, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animation: `twinkle-slow ${2.5 + i * 0.3}s ease-in-out ${s.delay}s infinite,
                          float        ${3.0 + i * 0.2}s ease-in-out ${s.delay}s infinite`,
            }}
          >
            <svg viewBox="0 0 24 24" fill="white" style={{ opacity: 0.6 }}>
              <path d={SPARKLE_PATH} />
            </svg>
          </div>
        ))}
      </div>
    </>
  );
}
