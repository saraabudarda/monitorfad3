import { motion } from 'framer-motion';
import type { WorkflowNode, LayerType } from '../data/nodes';

interface NodeCardProps {
  node: WorkflowNode;
  isActive: boolean;
  onClick: (node: WorkflowNode) => void;
}

const layerStyles: Record<LayerType, {
  border: string;
  borderActive: string;
  bg: string;
  iconBg: string;
  glow: string;
  accentColor: string;
}> = {
  source: {
    border: 'border-source-dark/40',
    borderActive: 'border-source-light',
    bg: 'bg-source-bg',
    iconBg: 'rgba(6, 182, 212, 0.15)',
    glow: '0 0 30px rgba(6,182,212,0.4), inset 0 0 20px rgba(6,182,212,0.05)',
    accentColor: '#22d3ee',
  },
  sync: {
    border: 'border-sync-dark/40',
    borderActive: 'border-sync-light',
    bg: 'bg-sync-bg',
    iconBg: 'rgba(34, 197, 94, 0.15)',
    glow: '0 0 30px rgba(34,197,94,0.4), inset 0 0 20px rgba(34,197,94,0.05)',
    accentColor: '#4ade80',
  },
  database: {
    border: 'border-database-dark/40',
    borderActive: 'border-database-light',
    bg: 'bg-database-bg',
    iconBg: 'rgba(20, 184, 166, 0.15)',
    glow: '0 0 30px rgba(20,184,166,0.4), inset 0 0 20px rgba(20,184,166,0.05)',
    accentColor: '#2dd4bf',
  },
  dashboard: {
    border: 'border-dashboard-dark/40',
    borderActive: 'border-dashboard-light',
    bg: 'bg-dashboard-bg',
    iconBg: 'rgba(245, 158, 11, 0.15)',
    glow: '0 0 30px rgba(245,158,11,0.4), inset 0 0 20px rgba(245,158,11,0.05)',
    accentColor: '#fbbf24',
  },
  agent: {
    border: 'border-agent-dark/40',
    borderActive: 'border-agent-light',
    bg: 'bg-agent-bg',
    iconBg: 'rgba(244, 63, 94, 0.15)',
    glow: '0 0 30px rgba(244,63,94,0.4), inset 0 0 20px rgba(244,63,94,0.05)',
    accentColor: '#fb7185',
  },
  users: {
    border: 'border-users-dark/40',
    borderActive: 'border-users-light',
    bg: 'bg-users-bg',
    iconBg: 'rgba(132, 204, 22, 0.15)',
    glow: '0 0 30px rgba(132,204,22,0.4), inset 0 0 20px rgba(132,204,22,0.05)',
    accentColor: '#a3e635',
  },
};

export function NodeCard({ node, isActive, onClick }: NodeCardProps) {
  const style = layerStyles[node.layer];
  const IconComponent = node.icon;
  const isComingSoon = node.badge === 'Coming soon';

  return (
    <motion.div
      id={node.id}
      onClick={() => onClick(node)}
      whileHover={{ scale: 1.03, y: -3 }}
      whileTap={{ scale: 0.98 }}
      animate={
        isActive
          ? { scale: [1, 1.04, 1], boxShadow: style.glow }
          : { scale: 1, boxShadow: '0 0 0px transparent' }
      }
      transition={{ duration: 0.5 }}
      className={`
        relative flex flex-col gap-2 p-4 rounded-xl border-2 cursor-pointer
        backdrop-blur-md transition-all duration-300
        min-w-[160px] max-w-[200px] flex-1
        ${style.bg}
        ${isActive ? style.borderActive : style.border}
        ${isComingSoon ? 'opacity-75 border-dashed' : ''}
      `}
    >
      {/* Icon circle + Title */}
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: style.iconBg }}
        >
          <IconComponent
            size={16}
            strokeWidth={2}
            style={{ color: style.accentColor }}
          />
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="font-bold text-[13px] text-white leading-tight">
            {node.name}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-[11px] text-gray-400 leading-relaxed">
        {node.description}
      </p>

      {/* Badge */}
      {node.badge && (
        <span
          className={`
            inline-flex self-start text-[9px] font-bold tracking-wider uppercase
            px-2.5 py-1 rounded-full mt-auto
            ${isComingSoon ? 'badge-shimmer' : ''}
          `}
          style={{
            backgroundColor: (node.badgeColor || '#666') + '20',
            color: node.badgeColor || '#aaa',
            border: `1px solid ${(node.badgeColor || '#666')}33`,
          }}
        >
          {node.badge}
        </span>
      )}
    </motion.div>
  );
}
