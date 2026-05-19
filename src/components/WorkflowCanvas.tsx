import { motion } from 'framer-motion';
import { NodeCard } from './NodeCard';
import { FlowConnector } from './FlowConnector';
import {
  nodes,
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

export function WorkflowCanvas({ activeNodeIds, onNodeClick }: Props) {
  const byLayer = (layer: LayerType) => nodes.filter((n) => n.layer === layer);

  // Check if any node in a layer is active
  const isLayerActive = (layer: LayerType) =>
    byLayer(layer).some((n) => activeNodeIds.includes(n.id));

  // Check if the flow between two layers should be active
  const isFlowActive = (fromLayer: LayerType, toLayer: LayerType) =>
    isLayerActive(fromLayer) && isLayerActive(toLayer);

  return (
    <div className="relative w-full mt-6">
      <div className="flex flex-col items-center">
        {layerOrder.map((layer, layerIndex) => {
          const config = layerConfig[layer];
          const layerNodes = byLayer(layer);
          const flowLabel = flowLabels.find((f) => f.afterLayer === layer);
          const nextLayer = layerOrder[layerIndex + 1];
          const active = isLayerActive(layer);

          return (
            <div key={layer} className="w-full flex flex-col items-center">
              {/* Layer section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: layerIndex * 0.1, duration: 0.5, ease: 'easeOut' }}
                className={`
                  w-full rounded-2xl border backdrop-blur-sm p-5
                  layer-section
                  ${active ? 'layer-active' : ''}
                `}
                style={{
                  borderColor: active
                    ? config.lightColor + '55'
                    : 'rgba(55, 65, 81, 0.35)',
                  backgroundColor: active
                    ? 'rgba(255,255,255,0.02)'
                    : 'rgba(10, 14, 26, 0.5)',
                }}
              >
                {/* Layer header */}
                <div className="flex items-center gap-3 mb-4">
                  {/* Color indicator dot */}
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: config.lightColor,
                      boxShadow: active
                        ? `0 0 8px ${config.lightColor}88`
                        : `0 0 4px ${config.lightColor}44`,
                    }}
                  />
                  <span
                    className="text-xs font-bold tracking-[0.2em] uppercase"
                    style={{ color: config.lightColor }}
                  >
                    {config.label}
                  </span>
                  {config.subtitle && (
                    <span className="text-xs text-gray-600 tracking-wide hidden sm:inline">
                      — {config.subtitle}
                    </span>
                  )}
                </div>

                {/* Node cards row */}
                <div className="flex flex-wrap gap-3">
                  {layerNodes.map((node, nodeIndex) => (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: layerIndex * 0.1 + nodeIndex * 0.04,
                        duration: 0.4,
                      }}
                    >
                      <NodeCard
                        node={node}
                        isActive={activeNodeIds.includes(node.id)}
                        onClick={onNodeClick}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Flow connector between layers */}
              {nextLayer && (
                <FlowConnector
                  fromLayer={layer}
                  toLayer={nextLayer}
                  label={flowLabel?.text || ''}
                  isActive={isFlowActive(layer, nextLayer)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
