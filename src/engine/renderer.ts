import type { IsoComponent, IsoConnection, Point2D } from '../types';
import { drawGrid } from './grid';
import { drawIsoComponent } from './components';
import { drawConnections } from './connection';

export interface RenderOptions {
  ctx: CanvasRenderingContext2D;
  components: IsoComponent[];
  connections: IsoConnection[];
  panOffset: Point2D;
  zoom: number;
  canvasWidth: number;
  canvasHeight: number;
  selectedId: string | null;
  selectedConnectionId: string | null;
  isDark: boolean;
}

export function render(options: RenderOptions): void {
  const {
    ctx,
    components,
    connections,
    panOffset,
    zoom,
    canvasWidth,
    canvasHeight,
    selectedId,
    selectedConnectionId,
    isDark,
  } = options;

  // Clear
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Background
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Grid
  drawGrid(ctx, panOffset, zoom, canvasWidth, canvasHeight, isDark);

  // Sort components by z-index then by grid position for proper overlap
  const sorted = [...components].sort((a, b) => {
    if (a.zIndex !== b.zIndex) return a.zIndex - b.zIndex;
    const aSort = a.gridX + a.gridY;
    const bSort = b.gridX + b.gridY;
    return aSort - bSort;
  });

  // Draw connections first (behind components)
  drawConnections(ctx, connections, sorted, selectedConnectionId);

  // Draw components
  for (const comp of sorted) {
    drawIsoComponent(ctx, comp, comp.id === selectedId);
  }
}
