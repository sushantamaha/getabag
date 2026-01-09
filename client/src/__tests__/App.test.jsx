import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';
import axios from 'axios';

// Mock axios
vi.mock('axios', () => ({
  default: {
    get: vi.fn(() => Promise.resolve({ data: [] })),
    post: vi.fn(() => Promise.resolve({ data: {} })),
  },
}));

describe('App Component', () => {
  it('renders the navbar with Home Services title', () => {
    render(<App />);
    const linkElement = screen.getByText(/Home Services/i);
    expect(linkElement).toBeInTheDocument();
  });

  it('renders login link when not authenticated', () => {
    render(<App />);
    const loginLink = screen.getByText(/Login/i);
    expect(loginLink).toBeInTheDocument();
  });
});
