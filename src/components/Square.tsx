import React from 'react';

interface SquareProps {
  value: 'X' | 'O' | null;
  onClick: () => void;
}

const Square: React.FC<SquareProps> = ({ value, onClick }) => {
  let display = null;
  if (value === 'X') {
    display = <span className="x">X</span>;
  } else if (value === 'O') {
    display = <span className="o">O</span>;
  }

  return (
    <button className="square" onClick={onClick}>
      {display}
    </button>
  );
};

export default Square;