from fastapi import APIRouter
from app.api.v1.endpoints import courses, optimizer

api_router = APIRouter()
api_router.include_router(courses.router, prefix="/courses", tags=["courses"])
api_router.include_router(optimizer.router, prefix="/optimizer", tags=["optimizer"])
