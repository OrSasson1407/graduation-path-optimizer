export default function RiskAnalysisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Risk Analysis Engine</h1>
        <p className="text-slate-400 mt-2">Predictive modeling for graduation delays and GPA impact.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 rounded-full border-8 border-amber-500 flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-amber-500">42%</span>
          </div>
          <h3 className="text-xl font-semibold">Medium Risk</h3>
          <p className="text-slate-400 mt-2">Probability of graduation delay based on current course load and historical bottleneck data.</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Critical Bottleneck Courses</h3>
          <div className="p-4 bg-red-950/20 border border-red-900/50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-red-400">Data Structures & Algorithms</span>
              <span className="text-xs bg-red-500/10 text-red-500 px-2 py-1 rounded">High Impact</span>
            </div>
            <p className="text-sm text-slate-400">Unlocks 5 mandatory downstream courses. Failing this delays graduation by 1 full semester.</p>
          </div>
          <div className="p-4 bg-amber-950/20 border border-amber-900/50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-amber-400">Computer Architecture</span>
              <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-1 rounded">Medium Impact</span>
            </div>
            <p className="text-sm text-slate-400">Prerequisite for Operating Systems. Available only in Spring semesters.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
