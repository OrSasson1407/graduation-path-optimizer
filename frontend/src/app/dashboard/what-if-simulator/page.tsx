export default function WhatIfSimulatorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">What-If Simulator</h1>
        <p className="text-slate-400 mt-2">Test schedule adjustments without affecting your official degree plan.</p>
      </div>

      <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-6">
        <h2 className="text-xl font-semibold text-blue-500">Simulation Scenarios</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-slate-700 hover:border-blue-500 hover:bg-slate-800 transition-colors rounded-lg">
            <h3 className="font-medium text-slate-200">Fail a Course</h3>
            <p className="text-sm text-slate-400 mt-1">Simulate the ripple effect of failing a core prerequisite.</p>
          </button>
          <button className="p-4 text-left border border-slate-700 hover:border-emerald-500 hover:bg-slate-800 transition-colors rounded-lg">
            <h3 className="font-medium text-slate-200">Summer Semester</h3>
            <p className="text-sm text-slate-400 mt-1">See how adding a summer load accelerates your path.</p>
          </button>
          <button className="p-4 text-left border border-slate-700 hover:border-amber-500 hover:bg-slate-800 transition-colors rounded-lg">
            <h3 className="font-medium text-slate-200">Reduce Load</h3>
            <p className="text-sm text-slate-400 mt-1">Drop to part-time and calculate the new graduation date.</p>
          </button>
        </div>
      </div>
    </div>
  );
}
