import { Play, RotateCcw, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { layerConfig, layerOrder } from '../data/nodes';

interface Props {
  onSimulate: () => void;
  onReset: () => void;
  isSimulating: boolean;
  currentStep: number;
  totalSteps: number;
}

export function SimulationControls({ onSimulate, onReset, isSimulating, currentStep, totalSteps }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-5 bg-gray-950/70 backdrop-blur-xl p-6 rounded-2xl border border-gray-800/60 shadow-2xl"
    >
      {/* Top row: Title + buttons */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-rose-500/20 flex items-center justify-center border border-gray-700/50">
            <Layers size={22} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-300 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              TimeVision AI
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              System Architecture — Full Data Pipeline
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSimulate}
            disabled={isSimulating}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-rose-600 hover:from-cyan-500 hover:to-rose-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/10 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Play size={15} className={isSimulating ? 'animate-pulse' : ''} />
            {isSimulating ? 'Simulating…' : 'Simulate Data Flow'}
          </button>
          <button
            onClick={onReset}
            title="Reset"
            className="p-2.5 bg-gray-800/80 hover:bg-gray-700 text-gray-400 hover:text-white rounded-xl transition-colors cursor-pointer border border-gray-700/50"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Bottom row: Legend + progress */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        {/* Layer legend */}
        <div className="flex items-center gap-4 flex-wrap">
          {layerOrder.map((key) => (
            <span key={key} className="flex items-center gap-1.5 group">
              <span
                className="w-2 h-2 rounded-full transition-transform group-hover:scale-150"
                style={{
                  backgroundColor: layerConfig[key].lightColor,
                  boxShadow: `0 0 6px ${layerConfig[key].lightColor}66`,
                }}
              />
              <span className="text-[11px] text-gray-500 group-hover:text-gray-300 transition-colors">
                {layerConfig[key].label}
              </span>
            </span>
          ))}
        </div>

        {/* Progress indicator */}
        {isSimulating && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex gap-1">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i < currentStep ? '#22d3ee' : '#1f2937',
                    boxShadow: i < currentStep ? '0 0 4px #22d3ee66' : 'none',
                  }}
                />
              ))}
            </div>
            <span className="text-[11px] text-gray-500">
              Step {currentStep}/{totalSteps}
            </span>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
