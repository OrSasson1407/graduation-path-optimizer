"use client";

import { useEffect, useState } from "react";
import { fetchCourses } from "@/lib/api";

interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  difficulty_score: number;
}

export default function DashboardOverview() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCourses()
      .then((data) => {
        setCourses(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch:", error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">Academic Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg border border-slate-800 bg-slate-900/50">
          <h3 className="text-slate-400 font-medium">Database Connection</h3>
          <div className="flex items-center mt-2 gap-2">
            <div className={`w-3 h-3 rounded-full ${courses.length > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
            <p className="text-2xl font-bold text-slate-200">
              {courses.length > 0 ? 'Connected' : 'Offline'}
            </p>
          </div>
        </div>
        <div className="p-6 rounded-lg border border-slate-800 bg-slate-900/50">
          <h3 className="text-slate-400 font-medium">Available Courses</h3>
          <p className="text-4xl font-bold mt-2 text-blue-500">
            {isLoading ? "..." : courses.length}
          </p>
        </div>
        <div className="p-6 rounded-lg border border-slate-800 bg-slate-900/50">
          <h3 className="text-slate-400 font-medium">System Status</h3>
          <p className="text-4xl font-bold mt-2 text-emerald-500">Optimal</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-slate-200 mb-4">Live Curriculum Feed</h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="p-6 text-slate-400">Loading live data from FastAPI...</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-slate-950 border-b border-slate-800">
                <tr>
                  <th className="p-4 text-slate-400 font-medium">Course Code</th>
                  <th className="p-4 text-slate-400 font-medium">Title</th>
                  <th className="p-4 text-slate-400 font-medium">Credits</th>
                  <th className="p-4 text-slate-400 font-medium">Difficulty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-mono text-blue-400">{course.code}</td>
                    <td className="p-4 text-slate-200">{course.title}</td>
                    <td className="p-4 text-slate-300">{course.credits}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        course.difficulty_score > 1.5 ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-500'
                      }`}>
                        {course.difficulty_score}x
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
