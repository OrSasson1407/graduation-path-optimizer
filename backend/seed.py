from app.db.session import SessionLocal
from app.models.academic import Department, Course, Prerequisite, Degree

def seed_db():
    db = SessionLocal()
    
    # Clean existing data to avoid unique constraint errors if run multiple times
    db.query(Prerequisite).delete()
    db.query(Course).delete()
    db.query(Degree).delete()
    db.query(Department).delete()
    db.commit()

    print("Initializing academic database...")

    # Create Department & Degree
    dept = Department(name="Computer Science & Mathematics", code="CS-MATH")
    db.add(dept)
    db.commit()

    deg = Degree(department_id=dept.id, name="B.Sc. Software Engineering", total_credits_required=160)
    db.add(deg)
    db.commit()

    # Inject Core Courses
    c_calc1 = Course(department_id=dept.id, code="MATH-101", title="Infinitesimal Calculus 1", credits=5.0, difficulty_score=1.5)
    c_calc2 = Course(department_id=dept.id, code="MATH-102", title="Infinitesimal Calculus 2", credits=5.0, difficulty_score=1.6)
    c_combo = Course(department_id=dept.id, code="MATH-201", title="Combinatorics", credits=4.0, difficulty_score=1.3)
    c_intro = Course(department_id=dept.id, code="CS-101", title="Introduction to Computer Science", credits=4.0, difficulty_score=1.1)
    c_oop = Course(department_id=dept.id, code="CS-202", title="Object-Oriented Programming", credits=5.0, difficulty_score=1.4)
    c_algo = Course(department_id=dept.id, code="CS-301", title="Algorithms", credits=4.0, difficulty_score=1.8)

    db.add_all([c_calc1, c_calc2, c_combo, c_intro, c_oop, c_algo])
    db.commit()

    # Map the Prerequisite DAG
    prereqs = [
        Prerequisite(course_id=c_calc2.id, prerequisite_course_id=c_calc1.id),
        Prerequisite(course_id=c_oop.id, prerequisite_course_id=c_intro.id),
        Prerequisite(course_id=c_algo.id, prerequisite_course_id=c_intro.id),
        Prerequisite(course_id=c_algo.id, prerequisite_course_id=c_combo.id) # Requires Combinatorics
    ]
    
    db.add_all(prereqs)
    db.commit()
    db.close()

    print("Successfully seeded B.Sc. Software Engineering curriculum!")

if __name__ == "__main__":
    seed_db()
