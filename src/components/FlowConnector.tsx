import { motion } from 'framer-motion';
import type { LayerType } from '../data/nodes';
import { layerConfig } from '../data/nodes';

interface FlowConnectorProps {
  fromLayer: LayerType;
  toLayer: LayerType;
  label: string;
  isActive: boolean;
}

export function FlowConnector({ fromLayer, toLayer, label, isActive }: FlowConnectorProps) {
  const fromColor = layerConfig[fromLayer].lightColor;
  const toColor = layerConfig[toLayer].lightColor;

  return (
    <div className="flex flex-col items-center py-3 gap-1">
      {/* Animated SVG arrow */}
      <svg width="40" height="36" viewBox="0 0 40 36" className="flow-connector">
        <defs>
          <linearGradient id={`grad-${fromLayer}-${toLayer}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fromColor} stopOpacity={isActive ? 0.9 : 0.2} />
            <stop offset="100%" stopColor={toColor} stopOpacity={isActive ? 0.9 : 0.2} />
          </linearGradient>
        </defs>
        {/* Vertical line */}
        <line
          x1="20" y1="0" x2="20" y2="24"
          stroke={`url(#grad-${fromLayer}-${toLayer})`}
          strokeWidth={isActive ? 2.5 : 1.5}
          strokeDasharray={isActive ? '6 4' : '3 3'}
          style={isActive ? { animation: 'dash-flow 1s linear infinite' } : undefined}
        />
        {/* Arrowhead */}
        <polygon
          points="14,22 20,32 26,22"
          fill={isActive ? toColor : '#374151'}
          opacity={isActive ? 0.9 : 0.3}
        />
      </svg>

      {/* Label text */}
      {label && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`
            text-[11px] tracking-wide text-center max-w-md leading-relaxed
            flow-label
            ${isActive ? 'text-gray-300' : 'text-gray-600'}
          `}
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
