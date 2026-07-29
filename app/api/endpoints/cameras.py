from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List

from app.api.deps import get_db, get_current_active_admin
from app.models.models import Camera
from app.schemas.schemas import CameraCreate, CameraResponse

router = APIRouter()

@router.get("/", response_model=List[CameraResponse])
async def list_cameras(db: AsyncSession = Depends(get_db), current_admin = Depends(get_current_active_admin)):
    result = await db.execute(select(Camera))
    return result.scalars().all()

@router.post("/", response_model=CameraResponse, status_code=status.HTTP_201_CREATED)
async def create_camera(camera: CameraCreate, db: AsyncSession = Depends(get_db), current_admin = Depends(get_current_active_admin)):
    new_camera = Camera(**camera.model_dump())
    db.add(new_camera)
    await db.commit()
    await db.refresh(new_camera)
    return new_camera

@router.delete("/{camera_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_camera(camera_id: int, db: AsyncSession = Depends(get_db), current_admin = Depends(get_current_active_admin)):
    result = await db.execute(select(Camera).where(Camera.id == camera_id))
    camera = result.scalars().first()
    if not camera:
        raise HTTPException(status_code=404, detail="Camera not found")
    
    await db.delete(camera)
    await db.commit()
    return None

@router.post("/{camera_id}/toggle", response_model=CameraResponse)
async def toggle_camera(camera_id: int, db: AsyncSession = Depends(get_db), current_admin = Depends(get_current_active_admin)):
    result = await db.execute(select(Camera).where(Camera.id == camera_id))
    camera = result.scalars().first()
    if not camera:
        raise HTTPException(status_code=404, detail="Camera not found")
    
    camera.status = "inactive" if camera.status == "active" else "active"
    await db.commit()
    await db.refresh(camera)
    return camera
