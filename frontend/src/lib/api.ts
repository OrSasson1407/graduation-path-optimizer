const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function fetchCourses() {
  const res = await fetch(`${API_URL}/courses/`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function generateOptimalPath(studentId: string) {
  const res = await fetch(`${API_URL}/optimizer/generate-path`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_id: studentId, target_credits_per_semester: 20 }),
  });
  if (!res.ok) throw new Error("Optimization failed");
  return res.json();
}
