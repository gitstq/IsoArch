import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useStore } from '../store/useStore';
import { render } from '../engine/renderer';
import { toGrid, screenToCanvas, isPointInComponent } from '../engine/projection';
import { generateId } from '../utils/helpers';
import { getDefByType } from '../data/componentDefs';
import type { IsoComponentDef } from '../types';

interface DragData {
  type: 'move' | 'pan';
  startX: number;
  startY: number;
  componentId?: string;
  origGridX?: number;
  origGridY?: number;
  origPanX?: number;
  origPanY?: number;
}

export const Canvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { state, dispatch } = useStore();
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [dragData, setDragData] = useState<DragData | null>(null);
  const animFrameRef = useRef<number>(0);

  // Resize observer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setCanvasSize({ width: Math.floor(width), height: Math.floor(height) });
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      render({
        ctx,
        components: state.components,
        connections: state.connections,
        panOffset: state.panOffset,
        zoom: state.zoom,
        canvasWidth: canvasSize.width,
        canvasHeight: canvasSize.height,
        selectedId: state.selectedId,
        selectedConnectionId: state.selectedConnectionId,
        isDark: state.theme === 'dark',
      });
    };

    cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(animFrameRef.current);
  }, [state.components, state.connections, state.panOffset, state.zoom, canvasSize, state.selectedId, state.selectedConnectionId, state.theme]);

  // Find component at screen position
  const findComponentAt = useCallback(
    (clientX: number, clientY: number): string | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const canvasPos = screenToCanvas(clientX, clientY, rect, state.panOffset, state.zoom);

      // Check in reverse order (top components first)
      const sorted = [...state.components].sort((a, b) => b.zIndex - a.zIndex || (b.gridX + b.gridY) - (a.gridX + a.gridY));
      for (const comp of sorted) {
        if (isPointInComponent(canvasPos.x, canvasPos.y, comp.gridX, comp.gridY, comp.gridZ, comp.width, comp.depth, comp.height)) {
          return comp.id;
        }
      }
      return null;
    },
    [state.components, state.panOffset, state.zoom],
  );

  // Handle drop from sidebar
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('componentType') as string;
      if (!type) return;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const gridPos = toGrid(e.clientX, e.clientY, state.panOffset, state.zoom);

      const def = getDefByType(type);
      if (!def) return;

      const newComp: import('../types').IsoComponent = {
        id: generateId(),
        type: def.type,
        label: def.label,
        gridX: gridPos.x - Math.floor(def.width / 2),
        gridY: gridPos.y - Math.floor(def.depth / 2),
        gridZ: 0,
        width: def.width,
        depth: def.depth,
        height: def.height,
        color: getDefaultColor(def),
        zIndex: state.components.length,
      };

      dispatch({ type: 'ADD_COMPONENT', payload: newComp });
    },
    [state.panOffset, state.zoom, state.components.length, dispatch],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  // Mouse down
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Middle button or space+click for pan
      if (e.button === 1) {
        setDragData({
          type: 'pan',
          startX: e.clientX,
          startY: e.clientY,
          origPanX: state.panOffset.x,
          origPanY: state.panOffset.y,
        });
        e.preventDefault();
        return;
      }

      if (e.button !== 0) return;

      const hitId = findComponentAt(e.clientX, e.clientY);

      if (state.tool === 'select') {
        if (hitId) {
          const comp = state.components.find((c) => c.id === hitId);
          if (comp) {
            dispatch({ type: 'SELECT', payload: { componentId: hitId, connectionId: null } });
            setDragData({
              type: 'move',
              startX: e.clientX,
              startY: e.clientY,
              componentId: hitId,
              origGridX: comp.gridX,
              origGridY: comp.gridY,
            });
          }
        } else {
          dispatch({ type: 'SELECT', payload: { componentId: null, connectionId: null } });
          setDragData({
            type: 'pan',
            startX: e.clientX,
            startY: e.clientY,
            origPanX: state.panOffset.x,
            origPanY: state.panOffset.y,
          });
        }
      } else if (state.tool === 'connect') {
        if (hitId) {
          if (!state.connectSourceId) {
            dispatch({ type: 'SET_CONNECT_SOURCE', payload: hitId });
            dispatch({ type: 'SELECT', payload: { componentId: hitId, connectionId: null } });
          } else if (hitId !== state.connectSourceId) {
            const conn: import('../types').IsoConnection = {
              id: generateId(),
              sourceId: state.connectSourceId,
              targetId: hitId,
              label: '',
              lineStyle: 'solid',
              color: '#94a3b8',
            };
            dispatch({ type: 'ADD_CONNECTION', payload: conn });
          }
        } else {
          dispatch({ type: 'SET_CONNECT_SOURCE', payload: null });
        }
      } else if (state.tool === 'delete') {
        if (hitId) {
          dispatch({ type: 'DELETE_COMPONENT', payload: hitId });
        }
      }
    },
    [state.tool, state.components, state.connectSourceId, state.panOffset, dispatch, findComponentAt],
  );

  // Mouse move
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragData) return;

      if (dragData.type === 'pan') {
        const dx = e.clientX - dragData.startX;
        const dy = e.clientY - dragData.startY;
        dispatch({
          type: 'SET_PAN',
          payload: {
            x: (dragData.origPanX ?? 0) + dx,
            y: (dragData.origPanY ?? 0) + dy,
          },
        });
      } else if (dragData.type === 'move' && dragData.componentId) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const gridPos = toGrid(e.clientX, e.clientY, state.panOffset, state.zoom);
        dispatch({
          type: 'MOVE_COMPONENT',
          payload: {
            id: dragData.componentId,
            gridX: gridPos.x - Math.floor((state.components.find((c) => c.id === dragData.componentId)?.width ?? 1) / 2),
            gridY: gridPos.y - Math.floor((state.components.find((c) => c.id === dragData.componentId)?.depth ?? 1) / 2),
          },
        });
      }
    },
    [dragData, state.panOffset, state.zoom, state.components, dispatch],
  );

  // Mouse up
  const handleMouseUp = useCallback(() => {
    if (dragData?.type === 'move' && dragData.componentId) {
      // Record history after move
      const comp = state.components.find((c) => c.id === dragData.componentId);
      if (comp && (comp.gridX !== dragData.origGridX || comp.gridY !== dragData.origGridY)) {
        // History is recorded on MOVE_COMPONENT end via a trick: dispatch UPDATE with same values
        dispatch({
          type: 'UPDATE_COMPONENT',
          payload: { id: dragData.componentId, updates: {} },
        });
      }
    }
    setDragData(null);
  }, [dragData, state.components, dispatch]);

  // Wheel zoom
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      const newZoom = Math.max(0.2, Math.min(3, state.zoom + delta));

      // Zoom towards cursor
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const scale = newZoom / state.zoom;
      const newPanX = mouseX - (mouseX - state.panOffset.x) * scale;
      const newPanY = mouseY - (mouseY - state.panOffset.y) * scale;

      dispatch({ type: 'SET_ZOOM', payload: newZoom });
      dispatch({ type: 'SET_PAN', payload: { x: newPanX, y: newPanY } });
    },
    [state.zoom, state.panOffset, dispatch],
  );

  return (
    <div
      ref={containerRef}
      className="flex-1 relative overflow-hidden"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        className="absolute inset-0 cursor-crosshair"
        style={{ cursor: state.tool === 'select' ? 'default' : state.tool === 'connect' ? 'crosshair' : 'not-allowed' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />
      {state.connectSourceId && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm shadow-lg z-10">
          Click target component to connect...
        </div>
      )}
    </div>
  );
};

function getDefaultColor(def: IsoComponentDef): string {
  const colorMap: Record<string, string> = {
    network: '#3b82f6',
    kubernetes: '#326ce5',
    aws: '#ff9900',
    gcp: '#4285f4',
    azure: '#0078d4',
    generic: '#8b5cf6',
  };
  return colorMap[def.category] || '#6366f1';
}
