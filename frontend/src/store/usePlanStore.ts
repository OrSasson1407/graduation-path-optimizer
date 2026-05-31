import { create } from "zustand";

interface PlanState {
  completedCourses: any[];
  plannedSemesters: any[][];
  setPlannedSemesters: (semesters: any[][]) => void;
}

export const usePlanStore = create<PlanState>((set) => ({
  completedCourses: [],
  plannedSemesters: [],
  setPlannedSemesters: (semesters) => set({ plannedSemesters: semesters }),
}));
