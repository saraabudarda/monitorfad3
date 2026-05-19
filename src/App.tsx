import { useState, useEffect, useCallback, useRef } from 'react';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { Sidebar } from './components/Sidebar';
import { SimulationControls } from './components/SimulationControls';
import { type WorkflowNode, simulationSteps } from './data/nodes';

function App() {
  const [activeNodeIds, setActiveNodeIds] = useState<string[]>([]);
  const [activeEdgeIds, setActiveEdgeIds] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  const stopSimulation = useCallback(() => {
    setIsSimulating(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveNodeIds([]);
    setActiveEdgeIds([]);
    setSelectedNode(null);
    setCurrentStep(0);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      if (step >= simulationSteps.length) {
        stopSimulation();
        return;
      }
      const s = simulationSteps[step];
      setActiveNodeIds((prev) => [...new Set([...prev, ...s.nodes])]);
      setActiveEdgeIds((prev) => [...new Set([...prev, ...s.edges])]);
      step++;
      setCurrentStep(step);
    }, 1800);
  };

  const handleReset = () => {
    stopSimulation();
    setActiveNodeIds([]);
    setActiveEdgeIds([]);
    setSelectedNode(null);
    setCurrentStep(0);
  };

  useEffect(() => () => stopSimulation(), [stopSimulation]);

  return (
    <div className="relative min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        <SimulationControls
          onSimulate={handleSimulate}
          onReset={handleReset}
          isSimulating={isSimulating}
          currentStep={currentStep}
          totalSteps={simulationSteps.length}
        />
        <WorkflowCanvas
          activeNodeIds={activeNodeIds}
          activeEdgeIds={activeEdgeIds}
          onNodeClick={(node) => setSelectedNode(node)}
        />

        {/* Footer */}
        <footer className="text-center py-6 text-gray-700 text-[11px] tracking-wider">
          TIMEVISION AI · SYSTEM ARCHITECTURE DEMO
        </footer>
      </div>
      <Sidebar node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}

export default App;
