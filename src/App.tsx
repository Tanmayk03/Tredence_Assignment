import { ConfigSidePanel } from './components/ConfigSidePanel';
import { NodePalette } from './components/NodePalette';
import { SimulationPanel } from './components/SimulationPanel';
import { WorkflowCanvas } from './components/WorkflowCanvas';

/**
 * Shell layout: palette | React Flow canvas | config drawer.
 * State lives in Zustand; simulation + automations use the service layer.
 */
export default function App() {
  return (
    <div className="flex h-screen flex-col bg-slate-100 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
        <div>
          <h1 className="text-base font-semibold">Workflow Designer</h1>
          <p className="text-xs text-slate-500">React Flow · Zustand · React Hook Form</p>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <NodePalette />
        <main className="relative min-h-0 min-w-0 flex-1">
          <WorkflowCanvas />
        </main>
        <ConfigSidePanel />
      </div>

      <SimulationPanel />
    </div>
  );
}
