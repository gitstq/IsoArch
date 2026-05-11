import React, { useCallback } from 'react';
import { useStore } from '../store/useStore';
import { exportPNG, exportSVG, exportJSON, importJSON } from '../utils/export';
import type { ToolType } from '../types';

const tools: { type: ToolType; label: string; icon: string }[] = [
  { type: 'select', label: 'Select', icon: '\u25C7' },
  { type: 'connect', label: 'Connect', icon: '\u2194' },
  { type: 'delete', label: 'Delete', icon: '\u2715' },
];

export const Toolbar: React.FC = () => {
  const { state, dispatch } = useStore();

  const handleUndo = useCallback(() => dispatch({ type: 'UNDO' }), [dispatch]);
  const handleRedo = useCallback(() => dispatch({ type: 'REDO' }), [dispatch]);
  const handleZoomIn = useCallback(() => dispatch({ type: 'SET_ZOOM', payload: state.zoom + 0.1 }), [dispatch, state.zoom]);
  const handleZoomOut = useCallback(() => dispatch({ type: 'SET_ZOOM', payload: state.zoom - 0.1 }), [dispatch, state.zoom]);
  const handleZoomReset = useCallback(() => {
    dispatch({ type: 'SET_ZOOM', payload: 1 });
    dispatch({ type: 'SET_PAN', payload: { x: 0, y: 0 } });
  }, [dispatch]);
  const handleClear = useCallback(() => {
    if (state.components.length === 0 && state.connections.length === 0) return;
    if (window.confirm('Clear all components and connections?')) {
      dispatch({ type: 'CLEAR_CANVAS' });
    }
  }, [dispatch, state.components.length, state.connections.length]);

  const handleExportPNG = useCallback(() => {
    exportPNG(state.components, state.connections, state.panOffset, state.zoom, state.theme === 'dark');
  }, [state.components, state.connections, state.panOffset, state.zoom, state.theme]);

  const handleExportSVG = useCallback(() => {
    exportSVG(state.components, state.connections, state.panOffset, state.zoom, state.theme === 'dark');
  }, [state.components, state.connections, state.panOffset, state.zoom, state.theme]);

  const handleExportJSON = useCallback(() => {
    exportJSON(state.components, state.connections);
  }, [state.components, state.connections]);

  const handleImportJSON = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const data = await importJSON(file);
        dispatch({ type: 'LOAD_STATE', payload: data });
      } catch (err) {
        alert('Failed to import: ' + (err instanceof Error ? err.message : 'Unknown error'));
      }
    };
    input.click();
  }, [dispatch]);

  const handleSave = useCallback(() => {
    exportJSON(state.components, state.connections);
  }, [state.components, state.connections]);

  return (
    <div className="h-12 bg-iso-surface border-b border-iso-border flex items-center px-3 gap-1 shrink-0 z-20">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-4">
        <span className="text-iso-accent font-bold text-lg tracking-tight">IsoArch</span>
      </div>

      <div className="w-px h-6 bg-iso-border mx-1" />

      {/* Tools */}
      {tools.map((tool) => (
        <button
          key={tool.type}
          onClick={() => dispatch({ type: 'SET_TOOL', payload: tool.type })}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
            state.tool === tool.type
              ? 'bg-iso-accent text-white'
              : 'text-iso-muted hover:text-iso-text hover:bg-iso-border'
          }`}
          title={tool.label}
        >
          <span className="mr-1">{tool.icon}</span>
          <span className="hidden sm:inline">{tool.label}</span>
        </button>
      ))}

      <div className="w-px h-6 bg-iso-border mx-1" />

      {/* Undo/Redo */}
      <button
        onClick={handleUndo}
        disabled={state.historyIndex <= 0}
        className="px-2 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Undo (Ctrl+Z)"
      >
        ↩
      </button>
      <button
        onClick={handleRedo}
        disabled={state.historyIndex >= state.history.length - 1}
        className="px-2 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Redo (Ctrl+Shift+Z)"
      >
        ↪
      </button>

      <div className="w-px h-6 bg-iso-border mx-1" />

      {/* Zoom */}
      <button
        onClick={handleZoomOut}
        className="px-2 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
        title="Zoom Out"
      >
        −
      </button>
      <button
        onClick={handleZoomReset}
        className="px-2 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors min-w-[48px] text-center"
        title="Reset Zoom"
      >
        {Math.round(state.zoom * 100)}%
      </button>
      <button
        onClick={handleZoomIn}
        className="px-2 py-1.5 rounded text-sm text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
        title="Zoom In"
      >
        +
      </button>

      <div className="flex-1" />

      {/* Export/Import */}
      <div className="flex items-center gap-1">
        <button
          onClick={handleSave}
          className="px-2.5 py-1.5 rounded text-xs text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
          title="Save JSON (Ctrl+S)"
        >
          Save
        </button>
        <button
          onClick={handleImportJSON}
          className="px-2.5 py-1.5 rounded text-xs text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
          title="Import JSON"
        >
          Import
        </button>
        <div className="w-px h-6 bg-iso-border mx-1" />
        <button
          onClick={handleExportPNG}
          className="px-2.5 py-1.5 rounded text-xs text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
          title="Export PNG (Ctrl+E)"
        >
          PNG
        </button>
        <button
          onClick={handleExportSVG}
          className="px-2.5 py-1.5 rounded text-xs text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
        >
          SVG
        </button>
        <button
          onClick={handleExportJSON}
          className="px-2.5 py-1.5 rounded text-xs text-iso-muted hover:text-iso-text hover:bg-iso-border transition-colors"
        >
          JSON
        </button>
        <div className="w-px h-6 bg-iso-border mx-1" />
        <button
          onClick={handleClear}
          className="px-2.5 py-1.5 rounded text-xs text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors"
          title="Clear Canvas"
        >
          Clear
        </button>
      </div>
    </div>
  );
};
