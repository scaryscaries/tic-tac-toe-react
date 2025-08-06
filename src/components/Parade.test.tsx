import React from 'react';
import { render, screen } from '@testing-library/react';
import Parade from './Parade';

describe('Parade', () => {
  it('shows the winner in the correct color', () => {
    render(<Parade winner="X" />);
    const winnerSpan = screen.getByText('X');
    expect(winnerSpan).toHaveStyle('color: #F44336');
    render(<Parade winner="O" />);
    const winnerSpanO = screen.getByText('O');
    expect(winnerSpanO).toHaveStyle('color: #2196F3');
  });

  it('renders all animal emojis', () => {
    render(<Parade winner="X" />);
    ['🐶', '🐱', '🐻', '🦊', '🐼', '🐵', '🐸', '🐧'].forEach(animal => {
      expect(screen.getByText(animal)).toBeInTheDocument();
    });
  });
});

export {};