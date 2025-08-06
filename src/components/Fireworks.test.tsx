import React from 'react';
import { render } from '@testing-library/react';
import Fireworks from './Fireworks';

describe('Fireworks', () => {
  it('renders fireworks container', () => {
    const { container } = render(<Fireworks />);
    expect(container.querySelector('.fireworks')).toBeInTheDocument();
  });

  it('renders at least one burst', () => {
    const { container } = render(<Fireworks />);
    expect(container.querySelector('.firework-burst')).toBeInTheDocument();
  });
});

export {};