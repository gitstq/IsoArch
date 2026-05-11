import React, { useRef, useEffect, useCallback } from 'react';
import { categoryLabels, categoryColors, getComponentsByCategory } from '../data/componentDefs';
import { drawComponentPreview } from '../engine/components';
import type { ComponentCategory, IsoComponentDef } from '../types';

const categories: ComponentCategory[] = ['network', 'kubernetes', 'aws', 'gcp', 'azure', 'generic'];

export const Sidebar: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState<ComponentCategory>('network');

  return (
    <div className="w-56 bg-iso-surface border-r border-iso-border flex flex-col shrink-0 overflow-hidden z-10">
      <div className="p-3 border-b border-iso-border">
        <h2 className="text-sm font-semibold text-iso-text">Components</h2>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-iso-border">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
              activeCategory === cat
                ? 'text-white'
                : 'text-iso-muted hover:text-iso-text'
            }`}
            style={{
              backgroundColor: activeCategory === cat ? categoryColors[cat] : undefined,
            }}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Component list */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-2 gap-2">
          {getComponentsByCategory(activeCategory).map((def) => (
            <ComponentItem key={def.type} def={def} categoryColor={categoryColors[def.category]} />
          ))}
        </div>
      </div>
    </div>
  );
};

interface ComponentItemProps {
  def: IsoComponentDef;
  categoryColor: string;
}

const ComponentItem: React.FC<ComponentItemProps> = ({ def, categoryColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawComponentPreview(ctx, def.type, categoryColor, canvas.width / 2, canvas.height / 2, 0.8);
  }, [def.type, categoryColor]);

  const handleDragStart = useCallback(
    (e: React.DragEvent) => {
      e.dataTransfer.setData('componentType', def.type);
      e.dataTransfer.effectAllowed = 'copy';
    },
    [def.type],
  );

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="flex flex-col items-center gap-1 p-2 rounded-lg cursor-grab hover:bg-iso-border/50 transition-colors group active:cursor-grabbing"
      title={def.label}
    >
      <canvas
        ref={canvasRef}
        width={60}
        height={50}
        className="pointer-events-none"
      />
      <span className="text-[10px] text-iso-muted group-hover:text-iso-text text-center leading-tight truncate w-full">
        {def.label}
      </span>
    </div>
  );
};
