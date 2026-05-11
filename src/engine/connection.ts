import type { IsoComponent, IsoConnection, Point2D } from '../types';
import { toScreen, GRID_UNIT } from './projection';

function getComponentCenter(comp: IsoComponent): Point2D {
  return toScreen({
    x: comp.gridX + comp.width / 2,
    y: comp.gridY + comp.depth / 2,
    z: comp.gridZ + comp.height / 2,
  });
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  from: Point2D,
  to: Point2D,
  color: string,
): void {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const headLen = 10;

  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(
    to.x - headLen * Math.cos(angle - Math.PI / 6),
    to.y - headLen * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(
    to.x - headLen * Math.cos(angle + Math.PI / 6),
    to.y - headLen * Math.sin(angle + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function drawConnections(
  ctx: CanvasRenderingContext2D,
  connections: IsoConnection[],
  components: IsoComponent[],
  selectedConnectionId: string | null,
): void {
  for (const conn of connections) {
    const source = components.find((c) => c.id === conn.sourceId);
    const target = components.find((c) => c.id === conn.targetId);
    if (!source || !target) continue;

    const from = getComponentCenter(source);
    const to = getComponentCenter(target);

    const isSelected = conn.id === selectedConnectionId;
    const lineColor = isSelected ? '#3b82f6' : conn.color || '#94a3b8';
    const lineWidth = isSelected ? 2.5 : 1.5;

    ctx.save();

    if (conn.lineStyle === 'dashed') {
      ctx.setLineDash([6, 4]);
    }

    // Orthogonal isometric routing
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;

    // Route: from -> midpoint offset -> to
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const offset = Math.min(dist * 0.3, 40);

    const cp1x = from.x + dx * 0.25;
    const cp1y = from.y + dy * 0.25 - offset;
    const cp2x = from.x + dx * 0.75;
    const cp2y = from.y + dy * 0.75 + offset;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, to.x, to.y);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    ctx.setLineDash([]);

    // Arrow head
    drawArrowHead(ctx, { x: cp2x, y: cp2y }, to, lineColor);

    // Label
    if (conn.label) {
      const labelX = midX;
      const labelY = midY - 12;

      ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const metrics = ctx.measureText(conn.label);
      const padding = 4;
      const tw = metrics.width + padding * 2;
      const th = 18;

      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.beginPath();
      ctx.roundRect(labelX - tw / 2, labelY - th / 2, tw, th, 3);
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(conn.label, labelX, labelY);
    }

    ctx.restore();
  }
}
