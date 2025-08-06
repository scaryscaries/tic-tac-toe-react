import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import Square from './Square';

describe('Square', () => {
  it('renders value', () => {
    const { getByText } = render(<Square value="X" onClick={() => {}} />);
    expect(getByText('X')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    const { container } = render(<Square value={null} onClick={handleClick} />);
    fireEvent.click(container.firstChild as HTMLElement);
    expect(handleClick).toHaveBeenCalled();
  });
});

export {};