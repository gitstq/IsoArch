import React, { useEffect, useCallback } from 'react';
import { StoreProvider, useStore } from './store/useStore';
import { Canvas } from './components/Canvas';
import { Toolbar } from './components/Toolbar';
import { Sidebar } from './components/Sidebar';
import { PropertiesPanel } from './components/PropertiesPanel';
import { ThemeToggle } from './components/ThemeToggle';
import { exportPNG, exportJSON } from './utils/export';

const AppContent: React.FC = () => {
  const { state, dispatch } = useStore();

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      // Delete/Backspace
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        if (state.selectedId) {
          dispatch({ type: 'DELETE_COMPONENT', payload: state.selectedId });
        } else if (state.selectedConnectionId) {
          dispatch({ type: 'DELETE_CONNECTION', payload: state.selectedConnectionId });
        }
        return;
      }

      // Ctrl+Z - Undo
      if (e.ctrlKey && !e.shiftKey && e.key === 'z') {
        e.preventDefault();
        dispatch({ type: 'UNDO' });
        return;
      }

      // Ctrl+Shift+Z - Redo
      if (e.ctrlKey && e.shiftKey && e.key === 'Z') {
        e.preventDefault();
        dispatch({ type: 'REDO' });
        return;
      }

      // Ctrl+S - Save
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        exportJSON(state.components, state.connections);
        return;
      }

      // Ctrl+E - Export PNG
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        exportPNG(state.components, state.connections, state.panOffset, state.zoom, state.theme === 'dark');
        return;
      }

      // Escape - Deselect
      if (e.key === 'Escape') {
        dispatch({ type: 'SELECT', payload: { componentId: null, connectionId: null } });
        dispatch({ type: 'SET_CONNECT_SOURCE', payload: null });
        dispatch({ type: 'SET_TOOL', payload: 'select' });
        return;
      }

      // Arrow keys - Move selected
      if (
        state.selectedId &&
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)
      ) {
        e.preventDefault();
        const comp = state.components.find((c) => c.id === state.selectedId);
        if (!comp) return;

        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowUp') { dx = -1; dy = -1; }
        if (e.key === 'ArrowDown') { dx = 1; dy = 1; }
        if (e.key === 'ArrowLeft') { dx = -1; dy = 1; }
        if (e.key === 'ArrowRight') { dx = 1; dy = -1; }

        dispatch({
          type: 'UPDATE_COMPONENT',
          payload: {
            id: state.selectedId,
            updates: {
              gridX: comp.gridX + dx,
              gridY: comp.gridY + dy,
            },
          },
        });
        return;
      }
    },
    [state.selectedId, state.selectedConnectionId, state.components, state.panOffset, state.zoom, state.theme, dispatch],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center">
        <Toolbar />
        <ThemeToggle />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Canvas />
        <PropertiesPanel />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;
