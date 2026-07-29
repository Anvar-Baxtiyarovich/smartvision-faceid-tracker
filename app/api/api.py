from fastapi import APIRouter
from app.api.endpoints import auth, employees, cameras, detection, stream

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(employees.router, prefix="/employees", tags=["employees"])
api_router.include_router(cameras.router, prefix="/cameras", tags=["cameras"])
api_router.include_router(detection.router, prefix="/detection", tags=["detection"])
api_router.include_router(stream.router, prefix="/stream", tags=["stream"])
