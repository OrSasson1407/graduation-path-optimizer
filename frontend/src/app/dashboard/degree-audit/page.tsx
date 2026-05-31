export default function DegreeAuditPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Degree Audit</h1>
        <p className="text-slate-400 mt-2">B.Sc. Software Engineering - Academic Requirement Tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-semibold mb-4 text-emerald-500">Completed Requirements</h2>
          <ul className="space-y-3">
            <li className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-emerald-900/50">
              <span>Infinitesimal Calculus 1</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">Completed</span>
            </li>
            <li className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-emerald-900/50">
              <span>Combinatorics</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">Completed</span>
            </li>
            <li className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-emerald-900/50">
              <span>Introduction to Computer Science</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">Completed</span>
            </li>
          </ul>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-semibold mb-4 text-amber-500">Missing Requirements</h2>
          <ul className="space-y-3">
            <li className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-amber-900/50">
              <span>Operating Systems</span>
              <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-1 rounded-full">Pending</span>
            </li>
            <li className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-amber-900/50">
              <span>Software Design Patterns</span>
              <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-1 rounded-full">Pending</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
