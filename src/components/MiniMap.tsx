import React, { useState, useRef } from 'react';
import { Map, X, Maximize2 } from 'lucide-react';
import { CanvasNode, Connection } from './CanvasPage';

interface MiniMapProps {
  nodes: CanvasNode[];
  connections: Connection[];
  panOffset: { x: number; y: number };
  zoomLevel: number;
  onPanChange: (newPan: { x: number; y: number }) => void;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export const MiniMap: React.FC<MiniMapProps> = ({
  nodes,
  connections,
  panOffset,
  zoomLevel,
  onPanChange,
  selectedNodeId,
  onSelectNode,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  const mapWidth = 200;
  const mapHeight = 120;

  // Calculate canvas extents
  const nodeXs = nodes.map((n) => n.x);
  const nodeYs = nodes.map((n) => n.y);

  const minX = Math.min(-100, ...nodeXs, 0);
  const maxX = Math.max(1400, ...nodeXs.map((x, i) => x + (nodes[i]?.width || 280)), 1200);
  const minY = Math.min(-100, ...nodeYs, 0);
  const maxY = Math.max(800, ...nodeYs.map((y) => y + 300), 700);

  const contentW = maxX - minX || 1;
  const contentH = maxY - minY || 1;

  const scaleX = mapWidth / contentW;
  const scaleY = mapHeight / contentH;
  const scale = Math.min(scaleX, scaleY);

  // Viewport calculation in canvas coordinates
  const viewportW = 1200 / (zoomLevel / 100);
  const viewportH = 750 / (zoomLevel / 100);
  const viewportX = -panOffset.x / (zoomLevel / 100);
  const viewportY = -panOffset.y / (zoomLevel / 100);

  // Viewport rectangle relative to mini-map
  const viewRectX = Math.max(0, Math.min(mapWidth, (viewportX - minX) * scale));
  const viewRectY = Math.max(0, Math.min(mapHeight, (viewportY - minY) * scale));
  const viewRectW = Math.max(16, Math.min(mapWidth, viewportW * scale));
  const viewRectH = Math.max(12, Math.min(mapHeight, viewportH * scale));

  const handlePointerDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const canvasTargetX = minX + clickX / scale;
    const canvasTargetY = minY + clickY / scale;

    const newPanX = -(canvasTargetX - viewportW / 2) * (zoomLevel / 100);
    const newPanY = -(canvasTargetY - viewportH / 2) * (zoomLevel / 100);

    onPanChange({ x: newPanX, y: newPanY });
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const canvasTargetX = minX + clickX / scale;
    const canvasTargetY = minY + clickY / scale;

    const newPanX = -(canvasTargetX - viewportW / 2) * (zoomLevel / 100);
    const newPanY = -(canvasTargetY - viewportH / 2) * (zoomLevel / 100);

    onPanChange({ x: newPanX, y: newPanY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="pointer-events-auto bg-white/95 backdrop-blur-md border border-gray-200 shadow-md rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-black hover:bg-gray-50 transition-all font-poppins cursor-pointer"
        title="Show Canvas Mini-map"
      >
        <Map className="w-3.5 h-3.5 text-gray-700" />
        <span>Mini-map</span>
      </button>
    );
  }

  return (
    <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-xl rounded-2xl p-2.5 w-[216px] flex flex-col gap-2 font-poppins text-xs transition-all animate-in fade-in zoom-in-95 duration-150">
      <div className="flex items-center justify-between text-[11px] font-bold text-gray-800 pb-1 border-b border-gray-100">
        <div className="flex items-center gap-1.5">
          <Map className="w-3.5 h-3.5 text-gray-800" />
          <span>Flow Structure</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              onPanChange({ x: 0, y: 0 });
            }}
            title="Center View"
            className="p-0.5 text-gray-400 hover:text-gray-700 rounded-xs hover:bg-gray-100 cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-0.5 text-gray-400 hover:text-gray-700 rounded-xs hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={mapRef}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        className="relative bg-slate-900 rounded-xl overflow-hidden cursor-crosshair border border-slate-800 shadow-inner"
        style={{ width: `${mapWidth}px`, height: `${mapHeight}px` }}
      >
        {/* Connection wires in minimap */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {connections.map((c) => {
            const fn = nodes.find((n) => n.id === c.fromNodeId);
            const tn = nodes.find((n) => n.id === c.toNodeId);
            if (!fn || !tn) return null;
            const x1 = (fn.x + (fn.width || 280) / 2 - minX) * scale;
            const y1 = (fn.y + 40 - minY) * scale;
            const x2 = (tn.x + (tn.width || 280) / 2 - minX) * scale;
            const y2 = (tn.y + 40 - minY) * scale;
            return (
              <line
                key={c.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="2,2"
              />
            );
          })}
        </svg>

        {/* Nodes in minimap */}
        {nodes.map((node) => {
          const nx = (node.x - minX) * scale;
          const ny = (node.y - minY) * scale;
          const nw = Math.max(14, (node.width || 280) * scale);
          const nh = Math.max(10, 100 * scale);
          const isSel = selectedNodeId === node.id;

          let colorClass = 'bg-sky-400';
          if (node.type === 'agent') colorClass = 'bg-amber-400';
          if (node.type === 'output') colorClass = 'bg-emerald-400';
          if (node.type === 'files') colorClass = 'bg-purple-400';
          if (node.type === 'trigger') colorClass = 'bg-rose-400';

          return (
            <div
              key={node.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node.id);
              }}
              style={{
                left: `${nx}px`,
                top: `${ny}px`,
                width: `${nw}px`,
                height: `${nh}px`,
              }}
              className={`absolute rounded-xs transition-transform cursor-pointer ${colorClass} ${
                isSel ? 'ring-2 ring-white scale-110 z-10 shadow-sm' : 'opacity-80 hover:opacity-100'
              }`}
            />
          );
        })}

        {/* Viewport boundary indicator */}
        <div
          style={{
            left: `${viewRectX}px`,
            top: `${viewRectY}px`,
            width: `${viewRectW}px`,
            height: `${viewRectH}px`,
          }}
          className="absolute border-2 border-emerald-400 bg-emerald-400/20 rounded-xs pointer-events-none transition-all duration-75 shadow-xs"
        />
      </div>

      <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono px-0.5">
        <span>Click / Drag to Pan</span>
        <span>{nodes.length} nodes</span>
      </div>
    </div>
  );
};
