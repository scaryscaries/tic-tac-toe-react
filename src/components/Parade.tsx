import React, { useEffect, useState } from 'react';

const animals = ['🐶', '🐱', '🐻', '🦊', '🐼', '🐵', '🐸', '🐧'];

const winnerColors: Record<string, string> = {
  X: '#F44336', // red for X
  O: '#2196F3', // blue for O
};

const Parade: React.FC<{ winner: string }> = ({ winner }) => {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCycle(c => c + 1), 4200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="parade-container">
      <div className="parade" key={cycle}>
        <span
          className="parade-banner"
          style={{ color: winnerColors[winner] || '#ff4081', borderColor: winnerColors[winner] || '#ff4081' }}
        >
          🏳️‍🌈 Winner: <span style={{ color: winnerColors[winner] || '#ff4081' }}>{winner}</span> 🏳️‍🌈
        </span>
        {animals.map((animal, i) => (
          <span className="parade-animal" key={i} style={{ animationDelay: `${i * 0.2}s` }}>
            {animal}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Parade;