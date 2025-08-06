import React, { useState, useEffect } from 'react';
import Board from './Board';
import { SquareValue } from '../types';
import Fireworks from './Fireworks';
import Parade from './Parade';

const calculateWinner = (squares: SquareValue[]): SquareValue => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6]             // diags
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
};

const isBoardFull = (squares: SquareValue[]) => squares.every(s => s);

const minimax = (
  squares: SquareValue[],
  isMaximizing: boolean
): { score: number; move: number | null } => {
  const winner = calculateWinner(squares);
  if (winner === 'O') return { score: 1, move: null };
  if (winner === 'X') return { score: -1, move: null };
  if (isBoardFull(squares)) return { score: 0, move: null };

  let bestMove: number | null = null;
  let bestScore = isMaximizing ? -Infinity : Infinity;

  for (let i = 0; i < squares.length; i++) {
    if (!squares[i]) {
      squares[i] = isMaximizing ? 'O' : 'X';
      const result = minimax(squares, !isMaximizing);
      squares[i] = null;
      if (isMaximizing) {
        if (result.score > bestScore) {
          bestScore = result.score;
          bestMove = i;
        }
      } else {
        if (result.score < bestScore) {
          bestScore = result.score;
          bestMove = i;
        }
      }
    }
  }
  return { score: bestScore, move: bestMove };
};

const Game: React.FC = () => {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  useEffect(() => {
    // AI plays for 'O'
    if (!xIsNext && !calculateWinner(squares) && !isBoardFull(squares)) {
      const { move } = minimax([...squares], true);
      if (move !== null) {
        const newSquares = squares.slice();
        newSquares[move] = 'O';
        setTimeout(() => {
          setSquares(newSquares);
          setXIsNext(true);
        }, 500); // slight delay for realism
      }
    }
  }, [xIsNext, squares]);

  const handleClick = (i: number) => {
    if (calculateWinner(squares) || squares[i] || !xIsNext) return;
    const newSquares = squares.slice();
    newSquares[i] = 'X';
    setSquares(newSquares);
    setXIsNext(false);
  };

  const winner = calculateWinner(squares);
  const status = winner
    ? `Winner: ${winner}`
    : isBoardFull(squares)
    ? "It's a draw!"
    : `Next player: ${xIsNext ? 'X' : 'O'}`;

return (
  <div>
    {winner && <Fireworks />}
    {winner && <Parade winner={winner} />}
    <div className="status">{status}</div>
    <Board squares={squares} onClick={handleClick} />
  </div>
);
};


export default Game;