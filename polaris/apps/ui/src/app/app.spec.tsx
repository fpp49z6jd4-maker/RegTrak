// @polaris/generated — edit with caution
import { render, screen } from '@testing-library/react';

import App from './app';

describe('App', () => {
  it('should render the Polaris title', () => {
    render(<App />);
    expect(screen.getByText('Polaris')).toBeTruthy();
  });

  it('should render the subtitle', () => {
    render(<App />);
    expect(screen.getByText('Production-grade full-stack application template')).toBeTruthy();
  });
});
