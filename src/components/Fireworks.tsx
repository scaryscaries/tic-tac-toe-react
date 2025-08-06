import React, { useEffect, useState } from 'react';

const SPECS_PER_BURST = 14;
const BURSTS = 4;
const COLORS = [
  '#FFEB3B', '#F44336', '#E91E63', '#9C27B0',
  '#2196F3', '#00BCD4', '#4CAF50', '#FF9800',
];

function Star({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <polygon
        points="9,1 11,7 17,7 12,11 14,17 9,13 4,17 6,11 1,7 7,7"
        fill={color}
        stroke={color}
        strokeWidth="1"
      />
    </svg>
  );
}

const Fireworks: React.FC = () => {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCycle(c => c + 1), 1200);
    return () => clearInterval(interval);
  }, []);

  const bursts = Array.from({ length: BURSTS }).map((_, i) => {
    const left = Math.random() * 70 + 15;
    const top = Math.random() * 50 + 20;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const specs = Array.from({ length: SPECS_PER_BURST }).map((_, j) => {
      const angle = (360 / SPECS_PER_BURST) * j;
      // Randomize duration and delay for dissipated effect
      const duration = 0.8 + Math.random() * 0.6; // 0.8s to 1.4s
      const delay = Math.random() * 0.3; // up to 0.3s
      return (
        <div
          key={j}
          className="firework-ray"
          style={{
            '--angle': `${angle}deg`,
            '--ray-color': color,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          } as React.CSSProperties}
        >
          <span className="firework-star">
            <Star color={color} />
          </span>
        </div>
      );
    });
    return (
      <div
        key={i + cycle * BURSTS}
        className="firework-burst"
        style={{
          left: `${left}vw`,
          top: `${top}vh`,
        }}
      >
        {specs}
      </div>
    );
  });

  return <div className="fireworks">{bursts}</div>;
};

export default Fireworks;