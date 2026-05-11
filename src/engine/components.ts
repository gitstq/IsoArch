import type { IsoComponent } from '../types';
import { toScreen, GRID_UNIT } from './projection';

function adjustColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `rgb(${r},${g},${b})`;
}

function hexToRgba(hex: string, alpha: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r},${g},${b},${alpha})`;
}

function drawBox(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  const p0 = toScreen({ x: gx, y: gy, z: gz + h });
  const p1 = toScreen({ x: gx + w, y: gy, z: gz + h });
  const p2 = toScreen({ x: gx + w, y: gy + d, z: gz + h });
  const p3 = toScreen({ x: gx, y: gy + d, z: gz + h });
  const p4 = toScreen({ x: gx, y: gy, z: gz });
  const p5 = toScreen({ x: gx + w, y: gy, z: gz });
  const p6 = toScreen({ x: gx + w, y: gy + d, z: gz });
  const p7 = toScreen({ x: gx, y: gy + d, z: gz });

  // Left face
  ctx.beginPath();
  ctx.moveTo(p3.x, p3.y);
  ctx.lineTo(p7.x, p7.y);
  ctx.lineTo(p6.x, p6.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right face
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p5.x, p5.y);
  ctx.lineTo(p6.x, p6.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Top face
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.closePath();
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawCylinder(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  const cx = gx + w / 2;
  const cy = gy + d / 2;

  const topCenter = toScreen({ x: cx, y: cy, z: gz + h });
  const bottomCenter = toScreen({ x: cx, y: cy, z: gz });

  const rx = (w * GRID_UNIT * Math.cos(Math.PI / 6)) / 2;
  const ry = (w * GRID_UNIT * Math.sin(Math.PI / 6)) / 2;

  // Body
  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, Math.PI, 0);
  ctx.lineTo(bottomCenter.x + rx, bottomCenter.y);
  ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right body
  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(bottomCenter.x - rx, bottomCenter.y);
  ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, 0, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Top ellipse
  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  const cx = gx + w / 2;
  const cy = gy + d / 2;

  const topCenter = toScreen({ x: cx, y: cy, z: gz + h });
  const bottomCenter = toScreen({ x: cx, y: cy, z: gz });

  const rx = (w * GRID_UNIT * Math.cos(Math.PI / 6)) / 2;
  const ry = (w * GRID_UNIT * Math.sin(Math.PI / 6)) / 2;

  // Body
  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, Math.PI, 0);
  ctx.lineTo(bottomCenter.x + rx, bottomCenter.y);
  ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(bottomCenter.x - rx, bottomCenter.y);
  ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, 0, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Cloud top - bumpy ellipse
  ctx.beginPath();
  ctx.ellipse(topCenter.x, topCenter.y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Cloud bumps
  const bumpR = ry * 0.5;
  const bumps = [
    { dx: -rx * 0.4, dy: -ry * 0.3 },
    { dx: 0, dy: -ry * 0.5 },
    { dx: rx * 0.4, dy: -ry * 0.3 },
  ];
  for (const bump of bumps) {
    ctx.beginPath();
    ctx.arc(topCenter.x + bump.dx, topCenter.y + bump.dy, bumpR, 0, Math.PI * 2);
    ctx.fillStyle = topColor;
    ctx.fill();
    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawServer(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  drawBox(ctx, gx, gy, gz, w, d, h, color);

  const p0 = toScreen({ x: gx, y: gy, z: gz + h });
  const p1 = toScreen({ x: gx + w, y: gy, z: gz + h });
  const p2 = toScreen({ x: gx + w, y: gy + d, z: gz + h });
  const p3 = toScreen({ x: gx, y: gy + d, z: gz + h });

  // Server rack lines on left face
  const p7 = toScreen({ x: gx, y: gy + d, z: gz });
  const p6 = toScreen({ x: gx + w, y: gy + d, z: gz });

  const slots = Math.max(1, Math.floor(h * 2));
  for (let i = 1; i < slots; i++) {
    const t = i / slots;
    const leftTop = {
      x: p3.x + (p7.x - p3.x) * t,
      y: p3.y + (p7.y - p3.y) * t,
    };
    const leftBottom = {
      x: p2.x + (p6.x - p2.x) * t,
      y: p2.y + (p6.y - p2.y) * t,
    };
    ctx.beginPath();
    ctx.moveTo(leftTop.x, leftTop.y);
    ctx.lineTo(leftBottom.x, leftBottom.y);
    ctx.strokeStyle = adjustColor(color, -60);
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  // LED indicators on front face
  const ledColor = '#22c55e';
  const ledCount = Math.min(3, Math.floor(h * 2));
  for (let i = 0; i < ledCount; i++) {
    const t = (i + 0.5) / (ledCount + 0.5);
    const lx = p3.x + (p7.x - p3.x) * t;
    const ly = p3.y + (p7.y - p3.y) * t;
    ctx.beginPath();
    ctx.arc(lx + 4, ly - 2, 2, 0, Math.PI * 2);
    ctx.fillStyle = ledColor;
    ctx.fill();
  }
}

function drawK8sPod(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  drawBox(ctx, gx, gy, gz, w, d, h, color);

  // K8s wheel icon on top
  const cx = gx + w / 2;
  const cy = gy + d / 2;
  const center = toScreen({ x: cx, y: cy, z: gz + h + 0.01 });
  const r = Math.min(w, d) * GRID_UNIT * 0.2;

  ctx.beginPath();
  ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 7; i++) {
    const angle = (i * Math.PI * 2) / 7;
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(center.x + Math.cos(angle) * r, center.y + Math.sin(angle) * r);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawDiamond(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  const cx = gx + w / 2;
  const cy = gy + d / 2;

  const top = toScreen({ x: cx, y: cy, z: gz + h * 1.5 });
  const front = toScreen({ x: cx, y: cy + d / 2, z: gz });
  const back = toScreen({ x: cx, y: cy - d / 2, z: gz });
  const left = toScreen({ x: cx - w / 2, y: cy, z: gz });
  const right = toScreen({ x: cx + w / 2, y: cy, z: gz });

  // Left face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(front.x, front.y);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(right.x, right.y);
  ctx.lineTo(front.x, front.y);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Back face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(back.x, back.y);
  ctx.closePath();
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawPerson(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  // Body (box)
  drawBox(ctx, gx + w * 0.15, gy + d * 0.15, gz, w * 0.7, d * 0.7, h * 0.5, color);

  // Head (sphere approximation)
  const cx = gx + w / 2;
  const cy = gy + d / 2;
  const headCenter = toScreen({ x: cx, y: cy, z: gz + h * 0.5 + h * 0.3 });
  const headR = Math.min(w, d) * GRID_UNIT * 0.15;

  ctx.beginPath();
  ctx.arc(headCenter.x, headCenter.y, headR, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawMonitor(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  drawBox(ctx, gx, gy, gz, w, d, h, color);

  // Screen on top face
  const margin = 0.15;
  const s0 = toScreen({ x: gx + margin, y: gy + margin, z: gz + h + 0.01 });
  const s1 = toScreen({ x: gx + w - margin, y: gy + margin, z: gz + h + 0.01 });
  const s2 = toScreen({ x: gx + w - margin, y: gy + d - margin, z: gz + h + 0.01 });
  const s3 = toScreen({ x: gx + margin, y: gy + d - margin, z: gz + h + 0.01 });

  ctx.beginPath();
  ctx.moveTo(s0.x, s0.y);
  ctx.lineTo(s1.x, s1.y);
  ctx.lineTo(s2.x, s2.y);
  ctx.lineTo(s3.x, s3.y);
  ctx.closePath();
  ctx.fillStyle = adjustColor(color, -80);
  ctx.fill();

  // Chart lines on screen
  const midX = (s0.x + s2.x) / 2;
  const midY = (s0.y + s2.y) / 2;
  ctx.beginPath();
  ctx.moveTo(s0.x + 3, s2.y - 3);
  ctx.lineTo(midX, midY);
  ctx.lineTo(s2.x - 3, s1.y + 3);
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawLambda(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
): void {
  const topColor = adjustColor(color, 30);
  const leftColor = adjustColor(color, -20);
  const rightColor = adjustColor(color, -40);
  const edgeColor = adjustColor(color, -60);

  const cx = gx + w / 2;
  const cy = gy + d / 2;

  const top = toScreen({ x: cx, y: cy, z: gz + h });
  const front = toScreen({ x: cx, y: cy + d / 2, z: gz });
  const back = toScreen({ x: cx, y: cy - d / 2, z: gz });
  const left = toScreen({ x: cx - w / 2, y: cy, z: gz });
  const right = toScreen({ x: cx + w / 2, y: cy, z: gz });

  // Left face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(front.x, front.y);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(right.x, right.y);
  ctx.lineTo(front.x, front.y);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Back face
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(back.x, back.y);
  ctx.closePath();
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Lambda symbol on left face
  const faceCenterX = (top.x + left.x + front.x) / 3;
  const faceCenterY = (top.y + left.y + front.y) / 3;
  ctx.font = `bold ${Math.floor(GRID_UNIT * 0.4)}px monospace`;
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('\u03BB', faceCenterX, faceCenterY);
}

type DrawFunction = (
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  gz: number,
  w: number,
  d: number,
  h: number,
  color: string,
) => void;

const shapeMap: Record<string, DrawFunction> = {
  server: drawServer,
  database: drawCylinder,
  'load-balancer': drawDiamond,
  firewall: drawBox,
  router: drawBox,
  cloud: drawCloud,
  pod: drawK8sPod,
  service: drawDiamond,
  deployment: drawBox,
  ingress: drawDiamond,
  configmap: drawBox,
  pvc: drawCylinder,
  'aws-ec2': drawServer,
  'aws-s3': drawCylinder,
  'aws-lambda': drawLambda,
  'aws-rds': drawCylinder,
  'gcp-compute': drawServer,
  'gcp-storage': drawCylinder,
  'gcp-functions': drawLambda,
  'azure-vm': drawServer,
  'azure-blob': drawCylinder,
  'azure-functions': drawLambda,
  user: drawPerson,
  'api-gateway': drawDiamond,
  'message-queue': drawBox,
  cache: drawCylinder,
  monitor: drawMonitor,
};

export function drawIsoComponent(
  ctx: CanvasRenderingContext2D,
  component: IsoComponent,
  isSelected: boolean,
): void {
  const { gridX, gridY, gridZ, width, depth, height, color, type } = component;
  const drawFn = shapeMap[type] || drawBox;

  ctx.save();

  if (isSelected) {
    ctx.shadowColor = hexToRgba(color, 0.6);
    ctx.shadowBlur = 12;
  }

  drawFn(ctx, gridX, gridY, gridZ, width, depth, height, color);

  ctx.restore();

  // Label
  const labelCenter = toScreen({
    x: gridX + width / 2,
    y: gridY + depth / 2,
    z: gridZ + height + 0.3,
  });

  ctx.save();
  ctx.font = `bold ${Math.max(10, Math.floor(GRID_UNIT * 0.28))}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const text = component.label.length > 12 ? component.label.slice(0, 11) + '...' : component.label;
  const metrics = ctx.measureText(text);
  const padding = 4;
  const textWidth = metrics.width + padding * 2;
  const textHeight = 16;

  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.beginPath();
  const rx = 3;
  const x = labelCenter.x - textWidth / 2;
  const y = labelCenter.y - textHeight / 2;
  ctx.roundRect(x, y, textWidth, textHeight, rx);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.fillText(text, labelCenter.x, labelCenter.y);
  ctx.restore();
}

export function drawComponentPreview(
  ctx: CanvasRenderingContext2D,
  type: string,
  color: string,
  centerX: number,
  centerY: number,
  scale: number,
): void {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  const drawFn = shapeMap[type] || drawBox;
  drawFn(ctx, -0.5, -0.5, 0, 1, 1, 1, color);

  ctx.restore();
}
