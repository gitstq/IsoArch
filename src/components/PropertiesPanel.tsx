import React, { useCallback } from 'react';
import { useStore } from '../store/useStore';

export const PropertiesPanel: React.FC = () => {
  const { state, dispatch } = useStore();

  const selectedComponent = state.selectedId
    ? state.components.find((c) => c.id === state.selectedId)
    : null;

  const selectedConnection = state.selectedConnectionId
    ? state.connections.find((c) => c.id === state.selectedConnectionId)
    : null;

  const handleUpdateComponent = useCallback(
    (updates: Record<string, unknown>) => {
      if (!state.selectedId) return;
      dispatch({
        type: 'UPDATE_COMPONENT',
        payload: { id: state.selectedId, updates },
      });
    },
    [state.selectedId, dispatch],
  );

  const handleUpdateConnection = useCallback(
    (updates: Record<string, unknown>) => {
      if (!state.selectedConnectionId) return;
      dispatch({
        type: 'UPDATE_CONNECTION',
        payload: { id: state.selectedConnectionId, updates },
      });
    },
    [state.selectedConnectionId, dispatch],
  );

  const handleDelete = useCallback(() => {
    if (state.selectedId) {
      dispatch({ type: 'DELETE_COMPONENT', payload: state.selectedId });
    } else if (state.selectedConnectionId) {
      dispatch({ type: 'DELETE_CONNECTION', payload: state.selectedConnectionId });
    }
  }, [state.selectedId, state.selectedConnectionId, dispatch]);

  return (
    <div className="w-60 bg-iso-surface border-l border-iso-border flex flex-col shrink-0 overflow-hidden z-10">
      <div className="p-3 border-b border-iso-border">
        <h2 className="text-sm font-semibold text-iso-text">Properties</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {!selectedComponent && !selectedConnection && (
          <p className="text-xs text-iso-muted text-center mt-8">
            Select a component or connection to edit its properties
          </p>
        )}

        {selectedComponent && (
          <div className="space-y-4">
            {/* Component Info */}
            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Type</label>
              <div className="text-sm text-iso-text bg-iso-bg rounded px-2 py-1.5">
                {selectedComponent.type}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Name</label>
              <input
                type="text"
                value={selectedComponent.label}
                onChange={(e) => handleUpdateComponent({ label: e.target.value })}
                className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
              />
            </div>

            {/* Color */}
            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedComponent.color}
                  onChange={(e) => handleUpdateComponent({ color: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer border border-iso-border"
                />
                <input
                  type="text"
                  value={selectedComponent.color}
                  onChange={(e) => handleUpdateComponent({ color: e.target.value })}
                  className="flex-1 bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text font-mono focus:outline-none focus:border-iso-accent"
                />
              </div>
            </div>

            {/* Size */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-iso-muted mb-1">Width</label>
                <input
                  type="number"
                  value={selectedComponent.width}
                  min={0.5}
                  max={4}
                  step={0.5}
                  onChange={(e) => handleUpdateComponent({ width: parseFloat(e.target.value) || 1 })}
                  className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-iso-muted mb-1">Depth</label>
                <input
                  type="number"
                  value={selectedComponent.depth}
                  min={0.5}
                  max={4}
                  step={0.5}
                  onChange={(e) => handleUpdateComponent({ depth: parseFloat(e.target.value) || 1 })}
                  className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-iso-muted mb-1">Height</label>
                <input
                  type="number"
                  value={selectedComponent.height}
                  min={0.3}
                  max={4}
                  step={0.1}
                  onChange={(e) => handleUpdateComponent({ height: parseFloat(e.target.value) || 1 })}
                  className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
                />
              </div>
            </div>

            {/* Z-Index */}
            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Layer (Z-Index)</label>
              <input
                type="number"
                value={selectedComponent.zIndex}
                min={0}
                max={100}
                onChange={(e) => handleUpdateComponent({ zIndex: parseInt(e.target.value) || 0 })}
                className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
              />
            </div>

            {/* Position */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-iso-muted mb-1">Grid X</label>
                <div className="text-sm text-iso-text bg-iso-bg rounded px-2 py-1.5">
                  {selectedComponent.gridX}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-iso-muted mb-1">Grid Y</label>
                <div className="text-sm text-iso-text bg-iso-bg rounded px-2 py-1.5">
                  {selectedComponent.gridY}
                </div>
              </div>
            </div>

            {/* Delete */}
            <button
              onClick={handleDelete}
              className="w-full px-3 py-2 rounded text-sm font-medium text-red-400 bg-red-900/20 hover:bg-red-900/40 transition-colors"
            >
              Delete Component
            </button>
          </div>
        )}

        {selectedConnection && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Connection</label>
              <div className="text-sm text-iso-text bg-iso-bg rounded px-2 py-1.5">
                {selectedConnection.sourceId.slice(0, 8)}... &rarr; {selectedConnection.targetId.slice(0, 8)}...
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Label</label>
              <input
                type="text"
                value={selectedConnection.label}
                onChange={(e) => handleUpdateConnection({ label: e.target.value })}
                placeholder="Connection label..."
                className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedConnection.color}
                  onChange={(e) => handleUpdateConnection({ color: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer border border-iso-border"
                />
                <input
                  type="text"
                  value={selectedConnection.color}
                  onChange={(e) => handleUpdateConnection({ color: e.target.value })}
                  className="flex-1 bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text font-mono focus:outline-none focus:border-iso-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-iso-muted mb-1">Line Style</label>
              <select
                value={selectedConnection.lineStyle}
                onChange={(e) => handleUpdateConnection({ lineStyle: e.target.value })}
                className="w-full bg-iso-bg border border-iso-border rounded px-2 py-1.5 text-sm text-iso-text focus:outline-none focus:border-iso-accent"
              >
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
              </select>
            </div>

            <button
              onClick={handleDelete}
              className="w-full px-3 py-2 rounded text-sm font-medium text-red-400 bg-red-900/20 hover:bg-red-900/40 transition-colors"
            >
              Delete Connection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
