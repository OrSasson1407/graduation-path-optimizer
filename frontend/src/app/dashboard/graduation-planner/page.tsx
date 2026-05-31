export default function GraduationPlannerPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-50">Graduation Planner</h1>
          <p className="text-slate-400 mt-2">Optimized semester-by-semester course distribution.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
          Re-Optimize Path
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Semester 1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-800/50 p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-slate-200">Fall 2026</h3>
            <span className="text-xs bg-slate-950 text-slate-400 px-2 py-1 rounded border border-slate-700">14.5 Credits</span>
          </div>
          <div className="p-4 flex-1 space-y-3">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="font-medium text-slate-200">Infinitesimal Calculus 2</div>
              <div className="text-xs text-slate-500 mt-1">MATH-102 • 5.0 Credits</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="font-medium text-slate-200">Linear Algebra</div>
              <div className="text-xs text-slate-500 mt-1">MATH-104 • 4.0 Credits</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg border-l-2 border-l-blue-500">
              <div className="font-medium text-blue-400">Object-Oriented Programming</div>
              <div className="text-xs text-slate-500 mt-1">CS-202 • 5.5 Credits</div>
            </div>
          </div>
        </div>

        {/* Semester 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-800/50 p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-slate-200">Spring 2027</h3>
            <span className="text-xs bg-slate-950 text-slate-400 px-2 py-1 rounded border border-slate-700">16.0 Credits</span>
          </div>
          <div className="p-4 flex-1 space-y-3">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg border-l-2 border-l-emerald-500">
              <div className="font-medium text-emerald-400">Data Structures</div>
              <div className="text-xs text-slate-500 mt-1">CS-204 • 4.0 Credits</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="font-medium text-slate-200">Algorithms</div>
              <div className="text-xs text-slate-500 mt-1">CS-301 • 4.0 Credits</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="font-medium text-slate-200">Operating Systems</div>
              <div className="text-xs text-slate-500 mt-1">CS-305 • 4.0 Credits</div>
            </div>
          </div>
        </div>

        {/* Semester 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col opacity-75">
          <div className="bg-slate-800/50 p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-slate-200">Fall 2027</h3>
            <span className="text-xs bg-slate-950 text-slate-400 px-2 py-1 rounded border border-slate-700">12.0 Credits</span>
          </div>
          <div className="p-4 flex-1 space-y-3">
             <div className="p-3 bg-slate-950 border border-slate-800 border-dashed rounded-lg flex items-center justify-center h-full">
               <span className="text-slate-500 text-sm text-center">Projected based on current progress...</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
