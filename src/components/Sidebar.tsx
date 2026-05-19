import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { WorkflowNode, LayerType } from '../data/nodes';
import { layerConfig } from '../data/nodes';

interface SidebarProps {
  node: WorkflowNode | null;
  onClose: () => void;
}

const layerLabels: Record<LayerType, { label: string; color: string }> = {
  source:    { label: 'DATA SOURCE LAYER',     color: layerConfig.source.lightColor },
  sync:      { label: 'SYNC LAYER',            color: layerConfig.sync.lightColor },
  database:  { label: 'DATABASE LAYER',        color: layerConfig.database.lightColor },
  dashboard: { label: 'DASHBOARD LAYER',       color: layerConfig.dashboard.lightColor },
  agent:     { label: 'AI AGENT LAYER',        color: layerConfig.agent.lightColor },
  users:     { label: 'END USERS LAYER',       color: layerConfig.users.lightColor },
};

export function Sidebar({ node, onClose }: SidebarProps) {
  return (
    <AnimatePresence>
      {node && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 22, stiffness: 120 }}
            className="fixed right-0 top-0 bottom-0 w-[420px] max-w-[90vw] bg-gray-950 border-l border-gray-800 z-50 p-8 shadow-2xl overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-gray-500 hover:text-white rounded-full hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="mt-6 flex flex-col gap-5">
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: layerLabels[node.layer].color + '22',
                  color: layerLabels[node.layer].color,
                }}
              >
                <node.icon size={28} strokeWidth={1.8} />
              </div>

              {/* Layer badge */}
              <span
                className="text-[11px] font-bold tracking-[0.15em]"
                style={{ color: layerLabels[node.layer].color }}
              >
                {layerLabels[node.layer].label}
              </span>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white -mt-2">{node.name}</h2>
              <p className="text-base text-gray-400 font-medium -mt-2">{node.description}</p>

              {/* Owner badge if present */}
              {node.badge && (
                <span
                  className="inline-flex self-start text-xs font-bold tracking-wide px-3 py-1 rounded-full -mt-1"
                  style={{
                    backgroundColor: (node.badgeColor || '#666') + '28',
                    color: node.badgeColor || '#aaa',
                    border: `1px solid ${(node.badgeColor || '#666')}44`,
                  }}
                >
                  {node.badge}
                </span>
              )}

              {/* Explanation */}
              <div className="bg-gray-900/80 rounded-xl p-5 border border-gray-800 mt-2">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Component Details
                </h3>
                <p className="text-gray-300 leading-relaxed text-[15px]">
                  {node.explanation}
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
