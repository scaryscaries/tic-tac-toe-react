import React from 'react';
import { render, screen } from '@testing-library/react';
import Game from './Game';

describe('Game', () => {
  it('renders the board and status', () => {
    render(<Game />);
    expect(screen.getByText(/Next player:/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(9);
  });
});
