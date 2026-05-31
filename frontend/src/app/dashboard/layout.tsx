import { ReactNode } from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50">
      <aside className="w-64 border-r border-slate-800 p-6 flex flex-col gap-4">
        <div className="text-xl font-bold text-blue-500 mb-8">Path Optimizer</div>
        <nav className="flex flex-col gap-2">
          <Link href="/dashboard" className="text-slate-300 hover:text-white hover:bg-slate-900 px-3 py-2 rounded-md transition-colors">Overview</Link>
          <Link href="/dashboard/degree-audit" className="text-slate-300 hover:text-white hover:bg-slate-900 px-3 py-2 rounded-md transition-colors">Degree Audit</Link>
          <Link href="/dashboard/graduation-planner" className="text-slate-300 hover:text-white hover:bg-slate-900 px-3 py-2 rounded-md transition-colors">Graduation Planner</Link>
          <Link href="/dashboard/prerequisite-graph" className="text-slate-300 hover:text-white hover:bg-slate-900 px-3 py-2 rounded-md transition-colors">Prerequisite Graph</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
