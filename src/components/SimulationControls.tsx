import { Play, RotateCcw } from 'lucide-react';
import { layerConfig, layerOrder } from '../data/nodes';

interface Props {
  onSimulate: () => void;
  onReset: () => void;
  isSimulating: boolean;
}

export function SimulationControls({ onSimulate, onReset, isSimulating }: Props) {
  return (
    <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center bg-gray-900/80 backdrop-blur-xl p-5 rounded-2xl border border-gray-800 shadow-lg gap-4">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-400 bg-clip-text text-transparent">
          TimeVision AI — System Architecture
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Full data pipeline: Moodle LMS → Supabase → Dashboard → AI Email Alerts
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Legend */}
        <div className="flex items-center gap-3 text-[11px] bg-gray-950/60 py-2 px-4 rounded-xl border border-gray-800 flex-wrap">
          {layerOrder.map((key) => (
            <span key={key} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: layerConfig[key].lightColor,
                  boxShadow: `0 0 6px ${layerConfig[key].lightColor}99`,
                }}
              />
              <span className="text-gray-400">{layerConfig[key].label.split(' ')[0]}</span>
            </span>
          ))}
        </div>

        {/* Buttons */}
        <button
          onClick={onSimulate}
          disabled={isSimulating}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-rose-600 hover:from-cyan-500 hover:to-rose-500 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_16px_rgba(6,182,212,0.25)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Play size={16} className={isSimulating ? 'animate-pulse' : ''} />
          {isSimulating ? 'Simulating…' : 'Simulate Data Flow'}
        </button>
        <button
          onClick={onReset}
          className="p-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl transition-colors cursor-pointer"
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </header>
  );
}
