import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-slate-950 text-slate-50">
      <main className="flex flex-col items-center gap-8 max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-blue-500">
          Graduation Path Optimizer
        </h1>
        <p className="text-lg text-slate-400">
          Navigate your B.Sc. Software Engineering degree with confidence. 
          Our optimization engine utilizes advanced topological sorting to map out the fastest, safest path to graduation.
        </p>
        <div className="flex gap-4">
          <Link href="/dashboard" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-colors">
            Enter Dashboard
          </Link>
          <Link href="/register" className="px-6 py-3 border border-slate-700 hover:bg-slate-800 rounded-md font-medium transition-colors">
            Create Account
          </Link>
        </div>
      </main>
    </div>
  );
}
