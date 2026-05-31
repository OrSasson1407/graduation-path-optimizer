from typing import Dict, List

class RiskAnalysisEngine:
    def __init__(self, critical_paths: List[Dict], student_gpa: float):
        self.critical_paths = critical_paths
        self.student_gpa = student_gpa

    def calculate_graduation_delay_risk(self) -> Dict:
        """
        Evaluates the risk of delayed graduation based on bottleneck courses.
        A course with high outgoing dependencies (e.g., required for 4+ downstream courses)
        flags as a high risk if the student has a history of failing prerequisites.
        """
        high_risk_courses = []
        risk_score = 0.0

        for path in self.critical_paths:
            dependencies_count = path.get("downstream_count", 0)
            difficulty = path.get("difficulty_score", 1.0)
            
            # Simple heuristic: heavily weighted bottleneck + high difficulty
            if dependencies_count > 3 and difficulty > 1.2:
                high_risk_courses.append({
                    "course_id": path["id"],
                    "reason": "Critical bottleneck with high historical fail rate."
                })
                risk_score += (dependencies_count * difficulty)

        normalized_risk = min(100.0, risk_score * 5)
        
        return {
            "overall_risk_score": round(normalized_risk, 2),
            "risk_level": "HIGH" if normalized_risk > 70 else "MEDIUM" if normalized_risk > 40 else "LOW",
            "critical_bottlenecks": high_risk_courses
        }
