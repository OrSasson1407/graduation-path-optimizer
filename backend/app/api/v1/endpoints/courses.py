from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.academic import Course

router = APIRouter()

@router.get("/")
def get_courses(db: Session = Depends(get_db)):
    return db.query(Course).all()
