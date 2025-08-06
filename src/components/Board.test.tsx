import React from 'react';
import { render } from '@testing-library/react';
import Board from './Board';
import { SquareValue } from '../types';

describe('Board', () => {
  it('renders 9 squares', () => {
    const squares: SquareValue[] = Array(9).fill(null);
    const { container } = render(<Board squares={squares} onClick={() => {}} />);
    expect(container.querySelectorAll('.square')).toHaveLength(9);
  });
});

export {};