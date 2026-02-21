import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App, { pickRandomAnimation, ANIMATIONS } from './App';

describe('Greeting App', () => {
  describe('UI on load', () => {
    it('displays label "Enter Your Name"', () => {
      render(<App />);
      expect(screen.getByText('Enter Your Name')).toBeInTheDocument();
    });

    it('displays text input with placeholder "Type your name here"', () => {
      render(<App />);
      const input = screen.getByPlaceholderText('Type your name here');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    it('displays button labeled "Greet"', () => {
      render(<App />);
      expect(screen.getByRole('button', { name: /greet/i })).toBeInTheDocument();
    });

    it('does not show greeting message before button click', () => {
      render(<App />);
      expect(screen.queryByTestId('greeting-message')).not.toBeInTheDocument();
    });
  });

  describe('Greet button behavior', () => {
    it('displays "Hello" with entered name below button when name is entered', async () => {
      const user = userEvent.setup();
      render(<App />);
      const input = screen.getByPlaceholderText('Type your name here');
      await user.type(input, 'Alice');
      await user.click(screen.getByRole('button', { name: /greet/i }));
      expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello, Alice!');
    });

    it('displays "Hello!" when input is empty and Greet is clicked', async () => {
      const user = userEvent.setup();
      render(<App />);
      await user.click(screen.getByRole('button', { name: /greet/i }));
      expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello!');
    });

    it('trims whitespace from name in greeting', async () => {
      const user = userEvent.setup();
      render(<App />);
      const input = screen.getByPlaceholderText('Type your name here');
      await user.type(input, '  Bob  ');
      await user.click(screen.getByRole('button', { name: /greet/i }));
      expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello, Bob!');
    });
  });

  describe('Animations', () => {
    it('triggers exactly one animation container when Greet is clicked', async () => {
      const user = userEvent.setup();
      render(<App />);
      await user.click(screen.getByRole('button', { name: /greet/i }));
      await waitFor(() => {
        const confetti = document.querySelector('.confetti-container');
        const popper = document.querySelector('.party-popper-container');
        const burst = document.querySelector('.glowing-burst-container');
        const count = [confetti, popper, burst].filter(Boolean).length;
        expect(count).toBe(1);
      });
    });

    it('clears animation after duration so next click can show a fresh one', async () => {
      vi.useFakeTimers();
      render(<App />);
      await act(async () => {
        screen.getByRole('button', { name: /greet/i }).click();
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(100);
      });
      const hasAnimation = () =>
        document.querySelector('.confetti-container') ||
        document.querySelector('.party-popper-container') ||
        document.querySelector('.glowing-burst-container');
      expect(hasAnimation()).toBeTruthy();
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2600);
      });
      expect(document.querySelector('.confetti-container')).toBeNull();
      expect(document.querySelector('.party-popper-container')).toBeNull();
      expect(document.querySelector('.glowing-burst-container')).toBeNull();
      vi.useRealTimers();
    });
  });

  describe('pickRandomAnimation', () => {
    it('returns one of confetti, popper, burst', () => {
      for (let i = 0; i < 30; i++) {
        const result = pickRandomAnimation();
        expect(ANIMATIONS).toContain(result);
      }
    });
  });
});
