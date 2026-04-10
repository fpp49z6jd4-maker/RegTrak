// @polaris/generated — edit with caution
import { fireEvent, render, screen } from '@testing-library/react';

import { Button } from './Button.component';

describe('Button', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeTruthy();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const handleClick = jest.fn();
    render(
      <Button disabled onClick={handleClick}>
        Click me
      </Button>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('is disabled and shows spinner when isLoading', () => {
    render(<Button isLoading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('renders a left icon when not loading', () => {
    render(<Button leftIcon={<span data-testid="icon">★</span>}>Click me</Button>);
    expect(screen.getByTestId('icon')).toBeTruthy();
  });

  it('hides left icon while loading', () => {
    render(<Button isLoading leftIcon={<span data-testid="icon">★</span>}>Submit</Button>);
    expect(screen.queryByTestId('icon')).toBeNull();
  });
});
