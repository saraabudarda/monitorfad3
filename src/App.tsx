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
    }, 1500);
  };

  const handleReset = () => {
    stopSimulation();
    setActiveNodeIds([]);
    setActiveEdgeIds([]);
    setSelectedNode(null);
  };

  useEffect(() => () => stopSimulation(), [stopSimulation]);

  return (
    <div className="min-h-screen p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <SimulationControls
          onSimulate={handleSimulate}
          onReset={handleReset}
          isSimulating={isSimulating}
        />
        <WorkflowCanvas
          activeNodeIds={activeNodeIds}
          activeEdgeIds={activeEdgeIds}
          onNodeClick={(node) => setSelectedNode(node)}
        />
      </div>
      <Sidebar node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}

export default App;
