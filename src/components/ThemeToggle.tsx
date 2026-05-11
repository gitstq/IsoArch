import React, { useCallback } from 'react';
import { useStore } from '../store/useStore';

export const ThemeToggle: React.FC = () => {
  const { state, dispatch } = useStore();

  const toggle = useCallback(() => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  }, [dispatch, state.theme]);

  return (
    <button
      onClick={toggle}
      className="px-2.5 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
      title={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {state.theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19'}
    </button>
  );
};
