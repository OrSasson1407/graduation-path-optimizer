from typing import List, Dict

class DegreeAuditEngine:
    def __init__(self, degree_requirements: List[Dict], student_record: List[Dict]):
        self.requirements = degree_requirements
        self.record = {course["id"]: course for course in student_record if course["status"] == "COMPLETED"}

    def run_audit(self) -> Dict:
        total_credits_earned = sum(c.get("credits", 0) for c in self.record.values())
        missing_requirements = []
        completed_requirements = []

        for req in self.requirements:
            if req["course_id"] in self.record:
                completed_requirements.append(req)
            else:
                missing_requirements.append(req)

        progress_percentage = (len(completed_requirements) / len(self.requirements)) * 100 if self.requirements else 0

        return {
            "total_credits_earned": total_credits_earned,
            "progress_percentage": round(progress_percentage, 2),
            "missing_requirements": missing_requirements,
            "completed_requirements": completed_requirements
        }
