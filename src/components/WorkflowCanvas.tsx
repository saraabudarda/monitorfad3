import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { NodeCard } from './NodeCard';
import {
  nodes,
  edges,
  flowLabels,
  layerOrder,
  layerConfig,
  type WorkflowNode,
  type LayerType,
} from '../data/nodes';

interface Props {
  activeNodeIds: string[];
  activeEdgeIds: string[];
  onNodeClick: (node: WorkflowNode) => void;
}

interface LineData {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sourceLayer: LayerType;
  targetLayer: LayerType;
}

function getAnchor(el: HTMLElement, container: HTMLElement, direction: 'bottom' | 'top'): { x: number; y: number } {
  const elRect = el.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();
  return {
    x: elRect.left - cRect.left + elRect.width / 2,
    y: direction === 'bottom'
      ? elRect.top - cRect.top + elRect.height
      : elRect.top - cRect.top,
  };
}

export function WorkflowCanvas({ activeNodeIds, activeEdgeIds, onNodeClick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<LineData[]>([]);

  const computeLines = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const newLines = edges
      .map((edge) => {
        const sourceEl = document.getElementById(edge.source);
        const targetEl = document.getElementById(edge.target);
        if (!sourceEl || !targetEl) return null;

        const sourceNode = nodes.find((n) => n.id === edge.source);
        const targetNode = nodes.find((n) => n.id === edge.target);
        if (!sourceNode || !targetNode) return null;

        // For same-layer edges, use center; for cross-layer, use bottom→top anchors
        const sameLayer = sourceNode.layer === targetNode.layer;
        const s = sameLayer
          ? getAnchor(sourceEl, container, 'bottom')
          : getAnchor(sourceEl, container, 'bottom');
        const t = sameLayer
          ? getAnchor(targetEl, container, 'top')
          : getAnchor(targetEl, container, 'top');

        return {
          id: edge.id,
          x1: s.x, y1: s.y,
          x2: t.x, y2: t.y,
          sourceLayer: sourceNode.layer,
          targetLayer: targetNode.layer,
        };
      })
      .filter(Boolean) as LineData[];

    setLines(newLines);
  }, []);

  useEffect(() => {
    const timer = setTimeout(computeLines, 150);
    window.addEventListener('resize', computeLines);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', computeLines);
    };
  }, [computeLines]);

  useEffect(() => {
    const timer = setTimeout(computeLines, 80);
    return () => clearTimeout(timer);
  }, [activeNodeIds, computeLines]);

  const byLayer = (layer: LayerType) => nodes.filter((n) => n.layer === layer);

  return (
    <div ref={containerRef} className="relative w-full mt-6">
      {/* SVG overlay for arrows */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 5 }}
      >
        <defs>
          {/* One arrowhead per layer color */}
          {layerOrder.map((layer) => (
            <marker
              key={`arrow-${layer}`}
              id={`arrow-${layer}`}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill={layerConfig[layer].lightColor} />
            </marker>
          ))}
          <marker id="arrow-default" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#374151" />
          </marker>
        </defs>

        {lines.map((line) => {
          const isActive = activeEdgeIds.includes(line.id);
          const color = isActive ? layerConfig[line.targetLayer].lightColor : '#1f2937';
          const markerId = isActive ? `arrow-${line.targetLayer}` : 'arrow-default';

          // Curved path for visual polish
          const midY = (line.y1 + line.y2) / 2;
          const dx = line.x2 - line.x1;
          const controlOffset = Math.abs(dx) > 60 ? dx * 0.15 : 0;
          const d = `M ${line.x1} ${line.y1} C ${line.x1 + controlOffset} ${midY}, ${line.x2 - controlOffset} ${midY}, ${line.x2} ${line.y2}`;

          return (
            <path
              key={line.id}
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={isActive ? 2 : 1}
              strokeDasharray={isActive ? '8 5' : '3 4'}
              markerEnd={`url(#${markerId})`}
              opacity={isActive ? 0.9 : 0.15}
              style={isActive ? { animation: 'dash-flow 0.8s linear infinite' } : undefined}
            />
          );
        })}
      </svg>

      {/* Layers stacked vertically */}
      <div className="relative z-10 flex flex-col gap-2">
        {layerOrder.map((layer, layerIndex) => {
          const config = layerConfig[layer];
          const layerNodes = byLayer(layer);
          const flowLabel = flowLabels.find((f) => f.afterLayer === layer);

          return (
            <div key={layer}>
              {/* Layer container */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: layerIndex * 0.08, duration: 0.4 }}
                className="rounded-2xl border border-gray-800/60 bg-gray-950/40 backdrop-blur-sm p-4"
              >
                {/* Layer header */}
                <div className="flex items-baseline gap-3 mb-3 pl-1">
                  <span
                    className="text-[11px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: config.lightColor }}
                  >
                    {config.label}
                  </span>
                  {config.subtitle && (
                    <span className="text-[11px] text-gray-600 tracking-wide">
                      — {config.subtitle}
                    </span>
                  )}
                </div>

                {/* Node cards in a horizontal flex row */}
                <div className="flex flex-wrap gap-3 justify-start">
                  {layerNodes.map((node) => (
                    <NodeCard
                      key={node.id}
                      node={node}
                      isActive={activeNodeIds.includes(node.id)}
                      onClick={onNodeClick}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Flow label arrow between layers */}
              {flowLabel && flowLabel.text && layerIndex < layerOrder.length - 1 && (
                <div className="flex items-center justify-center gap-2 py-2 text-gray-500">
                  <ChevronDown size={14} className="opacity-50" />
                  <span
                    className="text-[11px] tracking-wide"
                    style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}
                  >
                    {flowLabel.text}
                  </span>
                  <ChevronDown size={14} className="opacity-50" />
                </div>
              )}

              {/* Simple spacer if no flow label but not last */}
              {(!flowLabel || !flowLabel.text) && layerIndex < layerOrder.length - 1 && (
                <div className="flex items-center justify-center py-1.5">
                  <ChevronDown size={14} className="text-gray-700 opacity-40" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
