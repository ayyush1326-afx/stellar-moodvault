import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import MoodSelector from '../components/MoodSelector';
import { useMoodStore } from '../stores/moodStore';

// Mock heavy dependencies
vi.mock('framer-motion', () => ({
  motion: {
    button: ({ children, ...props }: any) => React.createElement('button', props, children),
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
  },
  AnimatePresence: ({ children }: any) => React.createElement(React.Fragment, null, children),
}));

describe('MoodSelector Component', () => {
  it('renders all 5 mood buttons', () => {
    const { getAllByRole } = render(<MoodSelector />);
    const buttons = getAllByRole('button');
    expect(buttons).toHaveLength(5);
  });

  it('highlights selected mood', () => {
    useMoodStore.setState({ mood: 'happy' });
    const { getByText } = render(<MoodSelector />);
    const happyButton = getByText(/happy/i).closest('button');
    expect(happyButton).toHaveClass('bg-mood-happy');
  });
});
