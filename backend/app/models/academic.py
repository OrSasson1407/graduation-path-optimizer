from sqlalchemy import Column, String, Float, Boolean, ForeignKey, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from app.db.base import Base

class Department(Base):
    __tablename__ = "departments"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    code = Column(String, unique=True, nullable=False)
    
    courses = relationship("Course", back_populates="department")
    degrees = relationship("Degree", back_populates="department")

class Degree(Base):
    __tablename__ = "degrees"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"))
    name = Column(String(150), nullable=False)
    total_credits_required = Column(Integer, nullable=False)
    
    department = relationship("Department", back_populates="degrees")
    requirements = relationship("DegreeRequirement", back_populates="degree")

class Course(Base):
    __tablename__ = "courses"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"))
    code = Column(String(20), unique=True, nullable=False)
    title = Column(String(150), nullable=False)
    credits = Column(Float, nullable=False)
    difficulty_score = Column(Float, default=1.0)
    is_active = Column(Boolean, default=True)
    
    department = relationship("Department", back_populates="courses")
    prerequisites = relationship(
        "Prerequisite", 
        foreign_keys="[Prerequisite.course_id]",
        back_populates="course"
    )

class Prerequisite(Base):
    __tablename__ = "prerequisites"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    course_id = Column(UUID(as_uuid=True), ForeignKey("courses.id"))
    prerequisite_course_id = Column(UUID(as_uuid=True), ForeignKey("courses.id"))
    is_corequisite = Column(Boolean, default=False)
    minimum_grade = Column(Float, default=60.0)
    
    course = relationship("Course", foreign_keys=[course_id], back_populates="prerequisites")
    prerequisite_course = relationship("Course", foreign_keys=[prerequisite_course_id])

class DegreeRequirement(Base):
    __tablename__ = "degree_requirements"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    degree_id = Column(UUID(as_uuid=True), ForeignKey("degrees.id"))
    course_id = Column(UUID(as_uuid=True), ForeignKey("courses.id"), nullable=True)
    requirement_type = Column(String(50))
    credits_required = Column(Float)
    
    degree = relationship("Degree", back_populates="requirements")
    course = relationship("Course")

class StudentCourse(Base):
    __tablename__ = "student_courses"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(String(255))
    course_id = Column(UUID(as_uuid=True), ForeignKey("courses.id"))
    status = Column(String(20))
    grade = Column(Float, nullable=True)
    semester_taken = Column(String(20))
    
    course = relationship("Course")
