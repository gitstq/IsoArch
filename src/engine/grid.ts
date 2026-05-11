import type { Point2D } from '../types';
import { GRID_UNIT, toScreen } from './projection';

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  panOffset: Point2D,
  zoom: number,
  canvasWidth: number,
  canvasHeight: number,
  isDark: boolean,
): void {
  ctx.save();
  ctx.translate(panOffset.x, panOffset.y);
  ctx.scale(zoom, zoom);

  const gridColor = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(100, 116, 139, 0.1)';
  const axisColor = isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(100, 116, 139, 0.25)';

  const range = 30;

  ctx.lineWidth = 0.5 / zoom;
  ctx.strokeStyle = gridColor;

  for (let i = -range; i <= range; i++) {
    const start = toScreen({ x: i, y: -range, z: 0 });
    const end = toScreen({ x: i, y: range, z: 0 });
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }

  for (let j = -range; j <= range; j++) {
    const start = toScreen({ x: -range, y: j, z: 0 });
    const end = toScreen({ x: range, y: j, z: 0 });
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }

  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1 / zoom;

  const origin = toScreen({ x: 0, y: 0, z: 0 });
  const xAxisEnd = toScreen({ x: range, y: 0, z: 0 });
  const yAxisEnd = toScreen({ x: 0, y: range, z: 0 });

  ctx.beginPath();
  ctx.moveTo(origin.x, origin.y);
  ctx.lineTo(xAxisEnd.x, xAxisEnd.y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(origin.x, origin.y);
  ctx.lineTo(yAxisEnd.x, yAxisEnd.y);
  ctx.stroke();

  ctx.restore();
}
