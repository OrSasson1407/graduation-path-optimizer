import PrerequisiteFlow from "@/components/graph/PrerequisiteFlow";

export default function PrerequisiteGraphPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Interactive Prerequisite Graph</h1>
        <p className="text-slate-400 mt-2">
          Visualize course dependencies. Green courses are completed, blue are unlocked, and dashed borders indicate locked courses missing prerequisites.
        </p>
      </div>
      
      <div className="w-full bg-slate-950 rounded-xl">
        <PrerequisiteFlow />
      </div>
    </div>
  );
}
