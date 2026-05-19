import { motion } from 'framer-motion';
import type { WorkflowNode, LayerType } from '../data/nodes';

interface NodeCardProps {
  node: WorkflowNode;
  isActive: boolean;
  onClick: (node: WorkflowNode) => void;
}

const layerColors: Record<LayerType, {
  border: string;
  borderActive: string;
  bg: string;
  text: string;
  glow: string;
}> = {
  source: {
    border: 'border-source-dark/60',
    borderActive: 'border-source',
    bg: 'bg-source-bg',
    text: 'text-source-light',
    glow: '0 0 24px rgba(6,182,212,0.5)',
  },
  sync: {
    border: 'border-sync-dark/60',
    borderActive: 'border-sync',
    bg: 'bg-sync-bg',
    text: 'text-sync-light',
    glow: '0 0 24px rgba(34,197,94,0.5)',
  },
  database: {
    border: 'border-database-dark/60',
    borderActive: 'border-database',
    bg: 'bg-database-bg',
    text: 'text-database-light',
    glow: '0 0 24px rgba(20,184,166,0.5)',
  },
  dashboard: {
    border: 'border-dashboard-dark/60',
    borderActive: 'border-dashboard',
    bg: 'bg-dashboard-bg',
    text: 'text-dashboard-light',
    glow: '0 0 24px rgba(245,158,11,0.5)',
  },
  agent: {
    border: 'border-agent-dark/60',
    borderActive: 'border-agent',
    bg: 'bg-agent-bg',
    text: 'text-agent-light',
    glow: '0 0 24px rgba(244,63,94,0.5)',
  },
  users: {
    border: 'border-users-dark/60',
    borderActive: 'border-users',
    bg: 'bg-users-bg',
    text: 'text-users-light',
    glow: '0 0 24px rgba(132,204,22,0.5)',
  },
};

export function NodeCard({ node, isActive, onClick }: NodeCardProps) {
  const colors = layerColors[node.layer];
  const IconComponent = node.icon;

  return (
    <motion.div
      id={node.id}
      onClick={() => onClick(node)}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      animate={
        isActive
          ? { scale: [1, 1.05, 1], boxShadow: [colors.glow, colors.glow, colors.glow] }
          : { scale: 1, boxShadow: '0 0 0px transparent' }
      }
      transition={{ duration: 0.5 }}
      className={`
        relative flex flex-col gap-1.5 p-3.5 rounded-xl border-2 cursor-pointer
        backdrop-blur-md transition-colors duration-300
        w-40 min-h-[88px]
        ${colors.bg} ${colors.text}
        ${isActive ? colors.borderActive : colors.border}
      `}
    >
      {/* Icon + title row */}
      <div className="flex items-start gap-2">
        <div className="shrink-0 mt-0.5">
          <IconComponent size={18} strokeWidth={1.8} />
        </div>
        <span className="font-bold text-[13px] text-gray-100 leading-tight">
          {node.name}
        </span>
      </div>

      {/* Description */}
      <p className="text-[11px] opacity-70 leading-snug pl-0">
        {node.description}
      </p>

      {/* Optional badge */}
      {node.badge && (
        <span
          className="inline-flex self-start mt-0.5 text-[9px] font-bold tracking-wide px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: (node.badgeColor || '#666') + '28',
            color: node.badgeColor || '#aaa',
            border: `1px solid ${(node.badgeColor || '#666')}44`,
          }}
        >
          {node.badge}
        </span>
      )}
    </motion.div>
  );
}
