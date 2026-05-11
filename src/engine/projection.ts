import type { Point3D, Point2D } from '../types';

const GRID_UNIT = 40;
const COS_30 = Math.cos(Math.PI / 6); // ~0.866
const SIN_30 = Math.sin(Math.PI / 6); // 0.5

export { GRID_UNIT };

export function toScreen(p: Point3D): Point2D {
  return {
    x: (p.x - p.y) * COS_30 * GRID_UNIT,
    y: (p.x + p.y) * SIN_30 * GRID_UNIT - p.z * GRID_UNIT,
  };
}

export function toGrid(screenX: number, screenY: number, panOffset: Point2D, zoom: number): Point3D {
  const sx = (screenX - panOffset.x) / zoom;
  const sy = (screenY - panOffset.y) / zoom;

  const a = sx / (COS_30 * GRID_UNIT);
  const b = sy / (SIN_30 * GRID_UNIT);

  const gridX = (a + b) / 2;
  const gridY = (b - a) / 2;

  return {
    x: Math.round(gridX),
    y: Math.round(gridY),
    z: 0,
  };
}

export function snapToGrid(value: number): number {
  return Math.round(value);
}

export function screenToCanvas(
  clientX: number,
  clientY: number,
  canvasRect: DOMRect,
  panOffset: Point2D,
  zoom: number,
): Point2D {
  return {
    x: (clientX - canvasRect.left - panOffset.x) / zoom,
    y: (clientY - canvasRect.top - panOffset.y) / zoom,
  };
}

export function getComponentScreenBounds(
  gridX: number,
  gridY: number,
  gridZ: number,
  width: number,
  depth: number,
  height: number,
): { min: Point2D; max: Point2D } {
  const corners: Point3D[] = [
    { x: gridX, y: gridY, z: gridZ },
    { x: gridX + width, y: gridY, z: gridZ },
    { x: gridX, y: gridY + depth, z: gridZ },
    { x: gridX + width, y: gridY + depth, z: gridZ },
    { x: gridX, y: gridY, z: gridZ + height },
    { x: gridX + width, y: gridY, z: gridZ + height },
    { x: gridX, y: gridY + depth, z: gridZ + height },
    { x: gridX + width, y: gridY + depth, z: gridZ + height },
  ];

  const screenCorners = corners.map(toScreen);
  const xs = screenCorners.map((c) => c.x);
  const ys = screenCorners.map((c) => c.y);

  return {
    min: { x: Math.min(...xs), y: Math.min(...ys) },
    max: { x: Math.max(...xs), y: Math.max(...ys) },
  };
}

export function isPointInComponent(
  px: number,
  py: number,
  gridX: number,
  gridY: number,
  gridZ: number,
  width: number,
  depth: number,
  height: number,
): boolean {
  const bounds = getComponentScreenBounds(gridX, gridY, gridZ, width, depth, height);
  return px >= bounds.min.x && px <= bounds.max.x && py >= bounds.min.y && py <= bounds.max.y;
}
