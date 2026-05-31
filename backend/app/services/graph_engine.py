from typing import List, Dict, Set
from collections import defaultdict, deque

class GraduationOptimizationEngine:
    def __init__(self, courses: List[Dict], prerequisites: List[Dict], completed_courses: Set[str]):
        """
        Initializes the Directed Acyclic Graph (DAG) for academic prerequisites.
        courses: List of dicts e.g., [{"id": "MATH101", "credits": 4.0}, ...]
        prerequisites: List of dicts e.g., [{"target": "MATH102", "dependency": "MATH101"}]
        completed_courses: Set of course IDs the student has already passed.
        """
        self.courses = {c["id"]: c for c in courses}
        self.adj_list = defaultdict(list)
        self.in_degree = defaultdict(int)
        self.completed = completed_courses
        
        # Initialize in-degrees for all courses
        for course_id in self.courses:
            self.in_degree[course_id] = 0
            
        self._build_graph(prerequisites)

    def _build_graph(self, prerequisites: List[Dict]):
        for prereq in prerequisites:
            target = prereq["target"]
            dependency = prereq["dependency"]
            self.adj_list[dependency].append(target)
            self.in_degree[target] += 1

    def generate_fastest_path(self, target_credits_per_semester: float = 20.0, max_semesters: int = 12) -> List[List[str]]:
        """
        Uses Kahn's Algorithm for Topological Sorting integrated with a Greedy Knapsack 
        approach to pack semesters optimally without violating credit constraints.
        """
        # Start with courses that have no prerequisites OR whose prerequisites are already completed
        queue = deque([
            node for node in self.courses 
            if self.in_degree[node] == 0 and node not in self.completed
        ])
        
        in_degree_tracker = self.in_degree.copy()
        semesters = []
        
        while queue and len(semesters) < max_semesters:
            current_semester = []
            current_credits = 0.0
            next_queue = deque()
            
            # Sort queue by a heuristic (e.g., number of outgoing edges) to prioritize bottleneck courses
            queue = deque(sorted(list(queue), key=lambda x: len(self.adj_list[x]), reverse=True))

            while queue:
                course_id = queue.popleft()
                course_credits = self.courses[course_id]["credits"]
                
                if current_credits + course_credits <= target_credits_per_semester:
                    current_semester.append(course_id)
                    current_credits += course_credits
                    
                    # Process outgoing edges (unlock subsequent courses)
                    for neighbor in self.adj_list[course_id]:
                        in_degree_tracker[neighbor] -= 1
                        if in_degree_tracker[neighbor] == 0 and neighbor not in self.completed:
                            next_queue.append(neighbor)
                else:
                    # Delay to the next semester if credit limit is reached
                    next_queue.append(course_id)
            
            if not current_semester:
                # Unresolvable cycle or unreachable graph state detected
                break 

            semesters.append(current_semester)
            queue = next_queue
            
        return semesters
