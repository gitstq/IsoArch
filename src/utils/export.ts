import type { IsoComponent, IsoConnection, Point2D } from '../types';
import { render } from '../engine/renderer';

export function exportPNG(
  components: IsoComponent[],
  connections: IsoConnection[],
  panOffset: Point2D,
  zoom: number,
  isDark: boolean,
): void {
  const width = 1920;
  const height = 1080;

  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return;

  const exportZoom = 1;
  const exportPan = { x: width / 2, y: height / 3 };

  render({
    ctx,
    components,
    connections,
    panOffset: exportPan,
    zoom: exportZoom,
    canvasWidth: width,
    canvasHeight: height,
    selectedId: null,
    selectedConnectionId: null,
    isDark,
  });

  const link = document.createElement('a');
  link.download = 'isoarch-diagram.png';
  link.href = offscreen.toDataURL('image/png');
  link.click();
}

export function exportSVG(
  components: IsoComponent[],
  connections: IsoConnection[],
  panOffset: Point2D,
  zoom: number,
  isDark: boolean,
): void {
  const width = 1920;
  const height = 1080;

  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return;

  const exportZoom = 1;
  const exportPan = { x: width / 2, y: height / 3 };

  render({
    ctx,
    components,
    connections,
    panOffset: exportPan,
    zoom: exportZoom,
    canvasWidth: width,
    canvasHeight: height,
    selectedId: null,
    selectedConnectionId: null,
    isDark,
  });

  const dataUrl = offscreen.toDataURL('image/png');
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
     width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image width="${width}" height="${height}" xlink:href="${dataUrl}"/>
</svg>`;

  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const link = document.createElement('a');
  link.download = 'isoarch-diagram.svg';
  link.href = URL.createObjectURL(blob);
  link.click();
  URL.revokeObjectURL(link.href);
}

export function exportJSON(components: IsoComponent[], connections: IsoConnection[]): void {
  const data = JSON.stringify({ version: 1, components, connections }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const link = document.createElement('a');
  link.download = 'isoarch-diagram.json';
  link.href = URL.createObjectURL(blob);
  link.click();
  URL.revokeObjectURL(link.href);
}

export function importJSON(file: File): Promise<{ components: IsoComponent[]; connections: IsoConnection[] }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = JSON.parse(text);
        if (data.components && data.connections) {
          resolve({ components: data.components, connections: data.connections });
        } else {
          reject(new Error('Invalid file format'));
        }
      } catch {
        reject(new Error('Failed to parse JSON'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
